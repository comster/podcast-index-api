// Offline unit tests: these stub global fetch, so they need no credentials
// and make no network calls. They cover request building, auth signing,
// query handling, and error behavior.

const { afterEach, describe, it, mock } = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('crypto')
const lib = require('../index.js')
const { PodcastIndexError } = lib

const KEY = 'test-key'
const SECRET = 'test-secret'
const USER_AGENT = 'podcast-index-api/unit-test'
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
    it('throws when key, secret, or userAgent is missing', () => {
        assert.throws(() => lib())
        assert.throws(() => lib(KEY))
        assert.throws(() => lib(KEY, SECRET))
        assert.doesNotThrow(() => lib(KEY, SECRET, USER_AGENT))
    })

    it('exposes the PodcastIndexError class', () => {
        assert.equal(typeof PodcastIndexError, 'function')
        assert.ok(new PodcastIndexError('x', 1) instanceof Error)
    })
})

describe('request building and signing', () => {
    it('builds the URL and signed auth headers', async () => {
        const fetchMock = stubFetch(200, { status: 'true', feeds: [] })
        const api = lib(KEY, SECRET, USER_AGENT)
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
        const api = lib(KEY, SECRET, USER_AGENT)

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
        const api = lib(KEY, SECRET, USER_AGENT)
        assert.deepEqual(await api.searchByTerm('x'), {
            status: 'true',
            feeds: [{ id: 1 }],
        })
    })

    it('throws PodcastIndexError when status is "false"', async () => {
        stubFetch(400, { status: 'false', description: 'Feed url not found.' })
        const api = lib(KEY, SECRET, USER_AGENT)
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

    it('throws PodcastIndexError on HTTP 500', async () => {
        stubFetch(500, { status: 'true' })
        const api = lib(KEY, SECRET, USER_AGENT)
        await assert.rejects(api.categoriesList(), PodcastIndexError)
    })

    it('throws PodcastIndexError on a non-JSON body', async () => {
        stubFetch(403, '<!DOCTYPE html><html>blocked</html>')
        const api = lib(KEY, SECRET, USER_AGENT)
        await assert.rejects(api.categoriesList(), (e) => {
            assert.ok(e instanceof PodcastIndexError)
            assert.equal(e.code, 403)
            assert.ok(e.message.includes('DOCTYPE'))
            return true
        })
    })

    it('low-level api() does not throw on API errors', async () => {
        stubFetch(400, { status: 'false', description: 'nope' })
        const api = lib(KEY, SECRET, USER_AGENT)
        const r = await api.api('podcasts/byfeedurl?url=x')
        assert.equal(r.statusCode, 400)
        assert.deepEqual(r.body, { status: 'false', description: 'nope' })
    })
})
