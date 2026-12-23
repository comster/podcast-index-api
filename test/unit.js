// Offline unit tests: these stub fetch or use a local server, so they need no
// credentials and never reach the live API. They cover client options, request
// building, auth signing, query handling, errors, and timeouts.

const { afterEach, describe, it, mock } = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('crypto')
const http = require('node:http')
const lib = require('../index.js')
const { PodcastIndexError } = lib

const KEY = 'test-key'
const SECRET = 'test-secret'
const USER_AGENT = 'podcast-index-api/unit-test'
const OPTIONS = { key: KEY, secret: SECRET, userAgent: USER_AGENT }
const BASE = 'https://api.podcastindex.org/api/1.0/'
const realFetch = globalThis.fetch

// Stub global fetch with a single response. `body` may be an object (sent as
// JSON) or a raw string (e.g. an HTML error page). Returns the mocked function.
function stubFetch(status, body) {
    const text = typeof body === 'string' ? body : JSON.stringify(body)
    return mock.method(globalThis, 'fetch', async () => ({
        status,
        text: async () => text,
    }))
}

afterEach(() => {
    mock.restoreAll()
    // restoreAll() leaves the first stub in place when a test stubs fetch twice
    globalThis.fetch = realFetch
})

describe('factory validation', () => {
    it('accepts one options object', () => {
        assert.equal(typeof lib(OPTIONS).searchByTerm, 'function')
    })

    it('throws when key, secret, or userAgent is missing', () => {
        const message = /API Key, Secret, and User-Agent are required/
        assert.throws(() => lib({}), message)
        for (const name of ['key', 'secret', 'userAgent']) {
            assert.throws(() => lib({ ...OPTIONS, [name]: undefined }), message)
        }
    })

    it('throws a TypeError showing the new form for a v2-style call', () => {
        for (const args of [
            [KEY, SECRET, USER_AGENT],
            [undefined, SECRET, USER_AGENT],
            [null],
            [],
        ]) {
            assert.throws(
                () => lib(...args),
                (e) => {
                    assert.ok(e instanceof TypeError)
                    assert.ok(
                        e.message.includes(
                            'podcastIndexApi({ key, secret, userAgent })',
                        ),
                    )
                    assert.ok(!e.message.includes(KEY))
                    assert.ok(!e.message.includes(SECRET))
                    return true
                },
            )
        }
    })

    it('throws a RangeError for an invalid timeoutMs', () => {
        for (const timeoutMs of [-1, 1.5, NaN, Infinity, 2 ** 31, '10', null]) {
            assert.throws(() => lib({ ...OPTIONS, timeoutMs }), RangeError)
        }
        for (const timeoutMs of [undefined, 0, 1, 2 ** 31 - 1]) {
            assert.doesNotThrow(() => lib({ ...OPTIONS, timeoutMs }))
        }
    })

    it('exposes the PodcastIndexError class', () => {
        assert.equal(typeof PodcastIndexError, 'function')
        assert.ok(new PodcastIndexError('x', 1) instanceof Error)
    })
})

describe('request building and signing', () => {
    it('builds the URL and signed auth headers', async () => {
        const fetchMock = stubFetch(200, { status: 'true', feeds: [] })
        const api = lib(OPTIONS)
        await api.searchByTerm('joerogan')

        assert.equal(fetchMock.mock.callCount(), 1)
        const [url, opts] = fetchMock.mock.calls[0].arguments
        assert.equal(url, `${BASE}search/byterm?q=joerogan`)

        const h = opts.headers
        assert.equal(h['User-Agent'], USER_AGENT)
        assert.equal(h['X-Auth-Key'], KEY)
        assert.equal(typeof h['X-Auth-Date'], 'string')
        assert.match(h['Authorization'], /^[a-f0-9]{40}$/)
        // The signature must be sha1(key + secret + X-Auth-Date)
        const expected = crypto
            .createHash('sha1')
            .update(KEY + SECRET + h['X-Auth-Date'])
            .digest('hex')
        assert.equal(h['Authorization'], expected)
    })

    it('omits null/undefined params but keeps presence flags', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)

        await api.podcastsTrending(10, null, null, null, null)
        assert.equal(
            fetchMock.mock.calls[0].arguments[0],
            `${BASE}podcasts/trending?max=10`,
        )

        fetchMock.mock.resetCalls()
        await api.searchByTerm('q', '', false, true) // fullText flag on
        const url = fetchMock.mock.calls[0].arguments[0]
        assert.ok(url.includes('q=q'))
        assert.ok(url.includes('fullText='))
    })
})

describe('responses and errors', () => {
    it('resolves the parsed body on success', async () => {
        stubFetch(200, { status: 'true', feeds: [{ id: 1 }] })
        const api = lib(OPTIONS)
        assert.deepEqual(await api.searchByTerm('x'), {
            status: 'true',
            feeds: [{ id: 1 }],
        })
    })

    it('throws PodcastIndexError when status is "false"', async () => {
        stubFetch(400, { status: 'false', description: 'Feed url not found.' })
        const api = lib(OPTIONS)
        await assert.rejects(api.podcastsByFeedUrl('http://nope'), (e) => {
            assert.ok(e instanceof Error)
            assert.ok(e instanceof PodcastIndexError)
            assert.equal(e.code, 400)
            assert.equal(e.message, 'Feed url not found.')
            assert.deepEqual(e.body, {
                status: 'false',
                description: 'Feed url not found.',
            })
            return true
        })
    })

    for (const [status, body, message] of [
        [401, { message: 'bad key' }, 'Request failed.'],
        [429, { error: 'rate limited' }, 'Request failed.'],
        [503, { error: 'down' }, 'Request failed.'],
        [500, { status: 'true' }, 'Request failed.'],
        [400, { status: false, description: 'Bad id.' }, 'Bad id.'],
        [404, null, 'Request failed.'],
        // The API answers some failed lookups with HTTP 200
        [200, { status: 'false', description: 'Not found.' }, 'Not found.'],
        [200, { status: false }, 'Request failed.'],
    ]) {
        it(`rejects HTTP ${status} ${JSON.stringify(body)}`, async () => {
            stubFetch(status, JSON.stringify(body))
            const api = lib(OPTIONS)
            for (const call of [
                () => api.categoriesList(),
                () => api.custom('any/path'),
            ]) {
                await assert.rejects(call, (e) => {
                    assert.ok(e instanceof PodcastIndexError)
                    assert.equal(e.code, status)
                    assert.equal(e.message, message)
                    assert.deepEqual(e.body, body)
                    return true
                })
            }
        })
    }

    for (const [status, text, message] of [
        [401, 'Authorization header invalid.', 'Authorization header invalid.'],
        [403, '<!DOCTYPE html>blocked', '<!DOCTYPE html>blocked'],
        [502, '', 'Request failed.'],
        [200, '<!DOCTYPE html>login', '<!DOCTYPE html>login'],
        [200, '', 'Request failed.'],
    ]) {
        it(`rejects HTTP ${status} with non-JSON body "${text}"`, async () => {
            stubFetch(status, text)
            await assert.rejects(lib(OPTIONS).categoriesList(), (e) => {
                assert.ok(e instanceof PodcastIndexError)
                assert.equal(e.code, status)
                assert.equal(e.message, message)
                assert.equal(e.body, undefined)
                return true
            })
        })
    }

    it('resolves 2xx JSON bodies that carry no failure status', async () => {
        for (const body of [null, [], { status: true }, { feeds: [] }]) {
            stubFetch(200, JSON.stringify(body))
            assert.deepEqual(await lib(OPTIONS).categoriesList(), body)
        }
    })

    it('api() resolves for every HTTP response', async () => {
        for (const [status, text, body] of [
            [200, '{"status":"true"}', { status: 'true' }],
            [400, '{"status":"false"}', { status: 'false' }],
            [401, 'Authorization header invalid.', undefined],
            [500, '', undefined],
        ]) {
            stubFetch(status, text)
            assert.deepEqual(await lib(OPTIONS).api('podcasts/byfeedurl'), {
                statusCode: status,
                body: body ?? text,
            })
        }
    })
})

describe('transport', () => {
    // Start a local server and return a fetch that sends every request to it
    async function localFetch(t, handler) {
        const server = http.createServer(handler)
        await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
        t.after(() => {
            server.closeAllConnections()
            server.close()
        })
        const { port } = server.address()
        return (url, init) => fetch(`http://127.0.0.1:${port}/`, init)
    }

    it('uses an injected fetch instead of the global one', async () => {
        const globalMock = stubFetch(500, {})
        const custom = mock.fn(async () => ({
            status: 200,
            text: async () => '{"status":"true"}',
        }))
        const api = lib({ ...OPTIONS, fetch: custom })
        assert.deepEqual(await api.categoriesList(), { status: 'true' })
        assert.equal(globalMock.mock.callCount(), 0)
        assert.equal(custom.mock.callCount(), 1)
        const [url, init] = custom.mock.calls[0].arguments
        assert.equal(url, `${BASE}categories/list?`)
        assert.equal(init.headers['X-Auth-Key'], KEY)
        assert.ok(init.signal instanceof AbortSignal)
    })

    it('wraps network failures and keeps the original as cause', async () => {
        const failure = (cause) => new TypeError('fetch failed', { cause })
        const coded = Object.assign(new Error('getaddrinfo'), {
            code: 'ENOTFOUND',
        })
        for (const [error, message] of [
            [failure(coded), 'Network error: ENOTFOUND'],
            [failure(new Error('bad port')), 'Network error: bad port'],
            [failure(), 'Network error: fetch failed'],
        ]) {
            const api = lib({
                ...OPTIONS,
                fetch: async () => {
                    throw error
                },
            })
            for (const call of [
                () => api.categoriesList(),
                () => api.api('any/path'),
            ]) {
                await assert.rejects(call, (e) => {
                    assert.ok(e instanceof PodcastIndexError)
                    assert.equal(e.message, message)
                    assert.equal(e.code, undefined)
                    assert.equal(e.body, undefined)
                    assert.equal(e.cause, error)
                    return true
                })
            }
        }
    })

    it('rejects when the connection drops mid-body', async (t) => {
        const fetch = await localFetch(t, (req, res) => {
            res.writeHead(200, { 'Content-Length': '100' })
            res.write('{"status":', () => res.destroy())
        })
        await assert.rejects(
            lib({ ...OPTIONS, fetch }).categoriesList(),
            (e) => {
                assert.ok(e instanceof PodcastIndexError)
                assert.match(e.message, /^Network error: /)
                assert.equal(e.code, undefined)
                assert.ok(e.cause instanceof Error)
                return true
            },
        )
    })

    for (const [name, handler] of [
        ['before the headers', () => {}],
        [
            'mid-body',
            (req, res) => {
                res.writeHead(200)
                res.write('{"status":')
            },
        ],
    ]) {
        it(`times out when the server stalls ${name}`, async (t) => {
            const fetch = await localFetch(t, handler)
            const api = lib({ ...OPTIONS, fetch, timeoutMs: 50 })
            for (const call of [
                () => api.categoriesList(),
                () => api.api('any/path'),
            ]) {
                await assert.rejects(call, (e) => {
                    assert.ok(e instanceof PodcastIndexError)
                    assert.equal(e.message, 'Request timed out after 50 ms.')
                    assert.equal(e.code, undefined)
                    assert.equal(e.cause.name, 'TimeoutError')
                    return true
                })
            }
        })
    }

    it('reports a timeout when the injected fetch throws its own error', async () => {
        const api = lib({
            ...OPTIONS,
            timeoutMs: 1,
            fetch: (url, { signal }) =>
                new Promise((resolve, reject) => {
                    // Keeps the process alive: the signal's timer does not
                    const timer = setTimeout(() => {}, 5000)
                    signal.addEventListener('abort', () => {
                        clearTimeout(timer)
                        reject(new Error('The operation was aborted.'))
                    })
                }),
        })
        await assert.rejects(api.categoriesList(), (e) => {
            assert.equal(e.message, 'Request timed out after 1 ms.')
            assert.equal(e.cause.name, 'TimeoutError')
            return true
        })
    })

    it('times out after 30 seconds by default and never with 0', async () => {
        const timeout = mock.method(AbortSignal, 'timeout')
        const fetchMock = stubFetch(200, { status: 'true' })

        await lib(OPTIONS).categoriesList()
        assert.deepEqual(timeout.mock.calls[0].arguments, [30000])

        await lib({ ...OPTIONS, timeoutMs: 0 }).categoriesList()
        assert.equal(timeout.mock.callCount(), 1)
        assert.equal(fetchMock.mock.calls[1].arguments[1].signal, undefined)
    })
})
