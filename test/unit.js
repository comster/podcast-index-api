// Offline unit tests: these stub fetch or use a local server, so they need no
// credentials and never reach the live API. They cover client options, request
// building, auth signing, query handling, errors, and timeouts.

const { afterEach, describe, it, mock } = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('crypto')
const http = require('node:http')
const { inspect, promisify } = require('node:util')
const execFile = promisify(require('node:child_process').execFile)
const { getEventListeners } = require('node:events')
const lib = require('../index.js')
const spec = require('../spec/pi_api.json')
const { PodcastIndexError } = lib

const KEY = 'test-key'
const SECRET = 'test-secret'
const USER_AGENT = 'podcast-index-api/unit-test'
const OPTIONS = { key: KEY, secret: SECRET, userAgent: USER_AGENT }
const BASE = 'https://api.podcastindex.org/api/1.0/'
const SITE_ROOT = 'https://api.podcastindex.org/'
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

// Every operation in the API spec, such as { method: 'GET', path: 'search/byterm' },
// with its query parameters and the URL that its path is relative to
function specOperations() {
    const resolve = (object) =>
        object.$ref
            ? object.$ref
                  .split('/')
                  .slice(1)
                  .reduce((value, key) => value[key], spec)
            : object
    return Object.entries(spec.paths).flatMap(([path, operations]) =>
        Object.entries(operations).map(
            ([method, { parameters = [], servers = spec.servers }]) => ({
                method: method.toUpperCase(),
                path: path.slice(1),
                base: `${servers[0].url}/`,
                parameters: parameters.map(resolve),
            }),
        ),
    )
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

    it('throws a TypeError when fetch is not a function', () => {
        for (const fetch of [null, false, 'nope', {}]) {
            assert.throws(() => lib({ ...OPTIONS, fetch }), {
                name: 'TypeError',
                message: 'fetch must be a function',
            })
        }
        assert.doesNotThrow(() => lib({ ...OPTIONS, fetch: undefined }))
    })

    it('throws a TypeError for values that cannot be sent as headers', () => {
        for (const options of [
            { userAgent: 'my-app ✓' },
            { userAgent: 'my-app\nX-Other: 1' },
            { key: 'private\nkey' },
        ]) {
            assert.throws(
                () => lib({ ...OPTIONS, ...options }),
                (e) => {
                    assert.ok(e instanceof TypeError)
                    assert.match(e.message, /valid HTTP header values/)
                    assert.ok(!e.message.includes('private'))
                    return true
                },
            )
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
        await api.searchByTerm({ q: 'joerogan' })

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

    it('sends flags without a value and omits unset parameters', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        for (const [query, expected] of [
            [{ clean: true }, '?clean='],
            [{ aponly: true }, '?aponly=true'],
            // The API would take `clean=false` as a set flag
            [{ clean: false, aponly: false, val: null, max: undefined }, ''],
            [{ max: 0, cat: 'a b,c' }, '?max=0&cat=a%20b%2Cc'],
        ]) {
            fetchMock.mock.resetCalls()
            await api.custom('search/byterm', query)
            await api.searchByTerm(query)
            for (const { arguments: args } of fetchMock.mock.calls) {
                assert.equal(args[0], `${BASE}search/byterm${expected}`)
            }
        }
    })

    it('custom() adds the query to one that is already in the path', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        for (const [path, query, expected] of [
            ['x?a=1', { b: 2 }, 'x?a=1&b=2'],
            ['x?a=1', undefined, 'x?a=1'],
            ['x?a=1', { b: false }, 'x?a=1'],
            ['x', { b: 2 }, 'x?b=2'],
            ['x', null, 'x'],
        ]) {
            fetchMock.mock.resetCalls()
            await api.custom(path, query)
            assert.equal(fetchMock.mock.calls[0].arguments[0], BASE + expected)
        }
    })

    it('rejects values that cannot be sent as a parameter', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        for (const value of [
            new Date(),
            new URL('http://example.com/rss'),
            [1, 2],
            {},
            () => {},
            Symbol('x'),
        ]) {
            for (const call of [
                () => api.recentFeeds({ since: value }),
                () => api.custom('recent/feeds', { since: value }),
            ]) {
                await assert.rejects(call, {
                    name: 'TypeError',
                    message: /^since must be a string, number or boolean\./,
                })
            }
        }
        assert.equal(fetchMock.mock.callCount(), 0)
        await api.custom('x', { id: 12n })
        assert.equal(fetchMock.mock.calls[0].arguments[0], `${BASE}x?id=12`)
    })

    it('sends every flag in the form that the spec gives', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        const unset = {}
        const names = new Set()
        for (const { path, parameters } of specOperations()) {
            for (const { name, schema, allowEmptyValue } of parameters) {
                if (schema.type !== 'boolean') continue
                names.add(name)
                if (name !== 'pretty') unset[name] = 0
                fetchMock.mock.resetCalls()
                await api.custom(path, { [name]: true })
                assert.equal(
                    fetchMock.mock.calls[0].arguments[0],
                    `${BASE}${path}?${name}=${allowEmptyValue ? '' : 'true'}`,
                )
            }
        }
        assert.ok(names.has('fulltext') && names.has('aponly'))

        // The named methods know all of them, so a falsy value leaves each one out
        for (const value of [0, '']) {
            for (const name of Object.keys(unset)) unset[name] = value
            fetchMock.mock.resetCalls()
            await api.statsCurrent(unset)
            assert.equal(
                fetchMock.mock.calls[0].arguments[0],
                `${BASE}stats/current`,
            )
        }
        // custom() sends them as they are
        await api.custom('x', { clean: '', fulltext: 0 })
        assert.equal(
            fetchMock.mock.calls[1].arguments[0],
            `${BASE}x?clean=&fulltext=0`,
        )
    })

    it('custom() sends a body as JSON, with POST unless told otherwise', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        for (const [settings, method, body] of [
            [undefined, 'GET', undefined],
            [{}, 'GET', undefined],
            [{ method: 'POST' }, 'POST', undefined],
            [{ body: ['a'] }, 'POST', '["a"]'],
            [{ body: null }, 'POST', 'null'],
            [{ method: 'PUT', body: {} }, 'PUT', '{}'],
        ]) {
            fetchMock.mock.resetCalls()
            await api.custom('any/path', { a: 1 }, settings)
            const [url, init] = fetchMock.mock.calls[0].arguments
            assert.equal(url, `${BASE}any/path?a=1`)
            assert.equal(init.method, method)
            assert.equal(init.body, body)
            assert.equal(
                init.headers['Content-Type'],
                body === undefined ? undefined : 'application/json',
            )
        }
    })

    it('custom() rejects invalid settings with a TypeError', async () => {
        // The real fetch, which would throw a TypeError for some of these too
        const fetchMock = mock.method(globalThis, 'fetch')
        const api = lib(OPTIONS)
        for (const settings of [
            { body: 1n },
            { method: 'GET', body: { a: 1 } },
            { method: 'head', body: null },
            { method: 'NOT VALID' },
            { method: 'TRACE' },
            null,
            5000,
            AbortSignal.abort(),
        ]) {
            await assert.rejects(api.custom('x', {}, settings), {
                name: 'TypeError',
            })
        }
        assert.equal(fetchMock.mock.callCount(), 0)
    })
})

describe('named methods', () => {
    const GUID = '917393e3-1b1e-5cef-ace4-edaa54e1f810'
    const URL = 'http://example.com/rss'
    const ENCODED_URL = 'http%3A%2F%2Fexample.com%2Frss'

    // Method, options, and the request they should cause
    const CASES = [
        [
            'searchByTerm',
            { q: 'a b', val: 'any', max: 5, similar: true, aponly: true },
            'search/byterm?q=a%20b&val=any&max=5&similar=&aponly=true',
        ],
        [
            'searchByTitle',
            { q: 'a', clean: true, fulltext: false },
            'search/bytitle?q=a&clean=',
        ],
        [
            'searchEpisodesByPerson',
            { q: 'a', fulltext: true },
            'search/byperson?q=a&fulltext=',
        ],
        ['searchMusicByTerm', { q: 'a' }, 'search/music/byterm?q=a'],
        ['itunesSearch', { term: 'a b' }, 'search?term=a%20b'],
        ['itunesLookup', { id: 1 }, 'lookup?id=1&entity=podcast'],
        [
            'podcastsByFeedUrl',
            { url: URL },
            `podcasts/byfeedurl?url=${ENCODED_URL}`,
        ],
        ['podcastsByFeedId', { id: 1 }, 'podcasts/byfeedid?id=1'],
        ['podcastsByFeedItunesId', { id: 1 }, 'podcasts/byitunesid?id=1'],
        ['podcastsByGUID', { guid: GUID }, `podcasts/byguid?guid=${GUID}`],
        [
            'podcastsBatchByGUID',
            { guids: [GUID] },
            'podcasts/batch/byguid',
            [GUID],
        ],
        ['podcastsByTag', undefined, 'podcasts/bytag?podcast-value='],
        [
            'podcastsByMedium',
            { medium: 'film' },
            'podcasts/bymedium?medium=film',
        ],
        ['podcastsTrending', undefined, 'podcasts/trending?max=10'],
        ['podcastsDead', undefined, 'podcasts/dead'],
        [
            'addByFeedUrl',
            { url: URL, chash: 'c', itunesid: 1 },
            `add/byfeedurl?url=${ENCODED_URL}&chash=c&itunesid=1`,
        ],
        ['addByItunesId', { id: 1 }, 'add/byitunesid?id=1'],
        [
            'episodesByFeedId',
            { id: '1,2', newest: true },
            'episodes/byfeedid?id=1%2C2&newest=&max=1000',
        ],
        [
            'episodesByFeedUrl',
            { url: URL },
            `episodes/byfeedurl?url=${ENCODED_URL}&max=10`,
        ],
        [
            'episodesByPodcastGUID',
            { guid: GUID },
            `episodes/bypodcastguid?guid=${GUID}`,
        ],
        [
            'episodesByItunesId',
            { id: 1, enclosure: 'e' },
            'episodes/byitunesid?id=1&enclosure=e&max=10',
        ],
        ['episodesById', { id: 1 }, 'episodes/byid?id=1'],
        [
            'episodesByGUID',
            { guid: 'g', podcastguid: GUID },
            `episodes/byguid?guid=g&podcastguid=${GUID}`,
        ],
        ['episodesLive', undefined, 'episodes/live'],
        ['episodesRandom', undefined, 'episodes/random?max=1'],
        [
            'recentFeeds',
            { lang: 'en', cat: 'news' },
            'recent/feeds?lang=en&cat=news&max=40',
        ],
        [
            'recentEpisodes',
            { excludeString: 'x', before: 1 },
            'recent/episodes?excludeString=x&before=1&max=10',
        ],
        [
            'recentNewFeeds',
            { feedid: 1, desc: true },
            'recent/newfeeds?feedid=1&desc=&max=20',
        ],
        ['recentNewValueFeeds', undefined, 'recent/newvaluefeeds'],
        ['recentData', { max: 5, since: 1 }, 'recent/data?max=5&since=1'],
        ['recentSoundbites', undefined, 'recent/soundbites?max=20'],
        ['valueByFeedId', { id: 1 }, 'value/byfeedid?id=1'],
        ['valueByFeedUrl', { url: URL }, `value/byfeedurl?url=${ENCODED_URL}`],
        [
            'valueByPodcastGUID',
            { guid: GUID },
            `value/bypodcastguid?guid=${GUID}`,
        ],
        [
            'valueByEpisodeGUID',
            { podcastguid: GUID, episodeguid: 'g' },
            `value/byepisodeguid?podcastguid=${GUID}&episodeguid=g`,
        ],
        [
            'valueBatchByEpisodeGUID',
            { episodes: { [GUID]: ['g'] } },
            'value/batch/byepisodeguid',
            { [GUID]: ['g'] },
        ],
        ['statsCurrent', undefined, 'stats/current'],
        ['categoriesList', undefined, 'categories/list'],
        ['hubPubNotifyById', { id: 1 }, 'hub/pubnotify?id=1'],
        ['hubPubNotifyByUrl', { url: URL }, `hub/pubnotify?url=${ENCODED_URL}`],
    ]
    const NAMES = CASES.map(([name]) => name)
    const OPERATIONS = specOperations()
    // The URL that the path of a case is relative to, according to the spec
    const baseOf = (path) =>
        OPERATIONS.find((operation) => operation.path === path.split('?')[0])
            .base

    for (const [name, options, path, body] of CASES) {
        it(`${name}() sends ${body ? 'POST' : 'GET'} ${path}`, async () => {
            const fetchMock = stubFetch(200, { status: 'true' })
            const before = structuredClone(options)
            await lib(OPTIONS)[name](options)
            assert.equal(fetchMock.mock.callCount(), 1)
            const [url, init] = fetchMock.mock.calls[0].arguments
            assert.equal(url, baseOf(path) + path)
            assert.equal(init.method, body ? 'POST' : 'GET')
            assert.equal(init.body, body && JSON.stringify(body))
            // The caller's object must stay as it was
            assert.deepEqual(options, before)
        })
    }

    it('are signed, except the two outside /api/1.0', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        const sent = async (call) => {
            fetchMock.mock.resetCalls()
            await call()
            const [url, { headers }] = fetchMock.mock.calls[0].arguments
            return { url, headers }
        }
        const assertSigned = ({ url, headers }) => {
            assert.ok(url.startsWith(BASE), url)
            assert.equal(headers['User-Agent'], USER_AGENT)
            assert.equal(headers['X-Auth-Key'], KEY)
            const signature = crypto
                .createHash('sha1')
                .update(KEY + SECRET + headers['X-Auth-Date'])
                .digest('hex')
            assert.equal(headers.Authorization, signature)
        }

        const unsigned = []
        for (const [name, options] of CASES) {
            const request = await sent(() => api[name](options))
            if (request.url.startsWith(BASE)) {
                assertSigned(request)
                continue
            }
            unsigned.push(name)
            assert.ok(request.url.startsWith(SITE_ROOT), request.url)
            assert.deepEqual(request.headers, { 'User-Agent': USER_AGENT })
        }
        assert.deepEqual(unsigned, ['itunesSearch', 'itunesLookup'])

        assertSigned(await sent(() => api.api('search')))
        // Not a setting for callers
        const settings = { siteRoot: true }
        assertSigned(await sent(() => api.custom('search', {}, settings)))
        assertSigned(await sent(() => api.statsCurrent({}, settings)))
    })

    it('are all covered by the cases above', () => {
        const { api, custom, ...named } = lib(OPTIONS)
        assert.deepEqual(Object.keys(named).sort(), [...NAMES].sort())
    })

    it('cover every endpoint in the spec', () => {
        const covered = new Set(
            CASES.map(([, , path, body]) =>
                [body ? 'POST' : 'GET', path.split('?')[0]].join(' '),
            ),
        )
        const WITHOUT_METHOD = {
            'POST add/byfeedurl': 'does the same as the GET form',
            'POST add/byitunesid': 'does the same as the GET form',
        }
        // Without the plain files on other hosts
        const operations = OPERATIONS.filter(
            ({ path }) => !path.startsWith('static/'),
        ).map(({ method, path }) => `${method} ${path}`)
        assert.deepEqual(
            operations.filter((operation) => !covered.has(operation)).sort(),
            Object.keys(WITHOUT_METHOD).sort(),
        )
    })

    it('keep the default for undefined and send nothing for null', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        for (const [name, options, path] of [
            ['recentFeeds', { max: undefined }, 'recent/feeds?max=40'],
            ['recentFeeds', { max: null }, 'recent/feeds'],
            ['recentFeeds', { max: 3 }, 'recent/feeds?max=3'],
            ['episodesByFeedId', { id: 1 }, 'episodes/byfeedid?id=1&max=10'],
            [
                'episodesByFeedId',
                { id: 1, newest: 0 },
                'episodes/byfeedid?id=1&max=10',
            ],
            [
                'episodesByFeedId',
                { id: 1, newest: true, max: 5 },
                'episodes/byfeedid?id=1&newest=&max=5',
            ],
        ]) {
            fetchMock.mock.resetCalls()
            await api[name](options)
            assert.equal(fetchMock.mock.calls[0].arguments[0], BASE + path)
        }
    })

    it('podcastsByTag() sends podcast-value unless another tag is set', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        const split = 'podcast-valueTimeSplit'
        for (const [options, query] of [
            [{ max: 3 }, '?max=3&podcast-value='],
            [{ [split]: false }, '?podcast-value='],
            [{ [split]: 0 }, '?podcast-value='],
            [{ [split]: true }, `?${split}=`],
            [
                { [split]: true, 'podcast-value': true },
                `?${split}=&podcast-value=`,
            ],
            [{ 'podcast-value': false }, ''],
        ]) {
            fetchMock.mock.resetCalls()
            await api.podcastsByTag(options)
            assert.equal(
                fetchMock.mock.calls[0].arguments[0],
                `${BASE}podcasts/bytag${query}`,
            )
        }
    })

    it('pass unknown options through', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        await api.statsCurrent({ brandNew: 1 })
        await api.podcastsBatchByGUID({ guids: [], brandNew: true })
        assert.deepEqual(
            fetchMock.mock.calls.map(({ arguments: [url] }) => url),
            [
                `${BASE}stats/current?brandNew=1`,
                `${BASE}podcasts/batch/byguid?brandNew=`,
            ],
        )
    })

    it('leave a missing batch list to the API', async () => {
        const fetchMock = stubFetch(400, { status: 'false' })
        const api = lib(OPTIONS)
        await assert.rejects(api.podcastsBatchByGUID(), PodcastIndexError)
        const [, init] = fetchMock.mock.calls[0].arguments
        assert.equal(init.method, 'POST')
        assert.equal(init.body, undefined)
    })

    it('reject a v2-style call with a TypeError that shows the new form', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        for (const [name, args, form] of [
            ['searchByTerm', ['private'], '{ q, val, clean, fulltext }'],
            ['podcastsByFeedId', [75075], '{ id }'],
            [
                'recentFeeds',
                [null, null, 'private'],
                '{ max, since, cat, lang, notcat }',
            ],
            [
                'podcastsTrending',
                [undefined, null],
                '{ max, since, lang, cat, notcat }',
            ],
            [
                'episodesRandom',
                [undefined, 'private'],
                '{ max, lang, cat, notcat, fulltext }',
            ],
            [
                'episodesByFeedId',
                [undefined, undefined, 'private'],
                '{ id, since, max, fulltext }',
            ],
            ['addByFeedUrl', [URL, 'private'], '{ url, chash, itunesid }'],
            ['podcastsBatchByGUID', [[GUID]], '{ guids }'],
            ['itunesSearch', ['private'], '{ term }'],
            ['itunesLookup', [1636765656], '{ id }'],
            ['categoriesList', ['private', 0, []], '{}'],
        ]) {
            await assert.rejects(api[name](...args), {
                name: 'TypeError',
                message: `Expected a single options object: ${name}(${form})`,
            })
        }
        assert.equal(fetchMock.mock.callCount(), 0)
    })

    it('reject misplaced settings and the old name of fulltext', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        const { signal } = new AbortController()
        for (const [options, message] of [
            [{ q: 'x', signal }, /^signal is not an option\..*\{ signal \}$/],
            [{ q: 'x', timeoutMs: 5 }, /^timeoutMs is not an option\./],
            [{ q: 'x', fullText: true }, /called fulltext, not fullText$/],
        ]) {
            await assert.rejects(api.searchByTerm(options), {
                name: 'TypeError',
                message,
            })
        }
        assert.equal(fetchMock.mock.callCount(), 0)
        // Unset, so there is nothing to lose
        await api.searchByTerm({ q: 'x', signal: undefined })
        assert.equal(fetchMock.mock.callCount(), 1)
    })

    it('reject invalid settings with a TypeError about the settings', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        const signal = AbortSignal.abort()
        for (const args of [
            [{ id: 1 }, 5000],
            [{ id: 1 }, null],
            [{ id: 1 }, []],
            [{ id: 1 }, signal],
            [undefined, signal],
        ]) {
            await assert.rejects(api.podcastsByFeedId(...args), {
                name: 'TypeError',
                message:
                    'Expected the request settings as an object: { signal, timeoutMs }',
            })
        }
        assert.equal(fetchMock.mock.callCount(), 0)
    })

    it('name only existing options in that error', async () => {
        const api = lib(OPTIONS)
        for (const [name, , url, body] of CASES) {
            const path = url.split('?')[0]
            const known = OPERATIONS.filter(
                (operation) => operation.path === path,
            ).flatMap(({ parameters }) => parameters.map((p) => p.name))
            if (body) known.push('guids', 'episodes')
            await assert.rejects(api[name]('v2'), ({ message }) => {
                const shown = message.match(/\{(.*)\}/)[1].match(/\w+/g) ?? []
                for (const option of shown) {
                    assert.ok(known.includes(option), `${name}: ${option}`)
                }
                return true
            })
        }
    })
})

// Their requests are built differently, but responses, errors and settings must work
// as for every other named method
describe('methods outside /api/1.0', () => {
    // Answers nothing, and rejects when its signal aborts
    const stalledFetch = (url, { signal }) =>
        new Promise((resolve, reject) => {
            signal.addEventListener('abort', () => reject(signal.reason))
        })

    for (const [name, options] of [
        ['itunesSearch', { term: 'batman' }],
        ['itunesLookup', { id: 1636765656 }],
    ]) {
        it(`${name}() resolves with an empty list when nothing matches`, async () => {
            const body = { resultCount: 0, results: [] }
            stubFetch(200, body)
            assert.deepEqual(await lib(OPTIONS)[name](options), body)
        })

        it(`${name}() needs its option`, async () => {
            const fetchMock = stubFetch(200, { resultCount: 0, results: [] })
            const api = lib(OPTIONS)
            const [option] = Object.keys(options)
            for (const args of [
                [],
                [{}],
                [{ q: 'batman' }],
                [{ [option]: undefined }],
                [{ [option]: null }],
            ]) {
                await assert.rejects(api[name](...args), {
                    name: 'TypeError',
                    message: `${name} needs the option ${option}`,
                })
            }
            assert.equal(fetchMock.mock.callCount(), 0)
            // Such as an empty search box. The API finds nothing for it.
            await api[name]({ [option]: '' })
            assert.equal(fetchMock.mock.callCount(), 1)
        })

        it(`${name}() rejects a plain-text 403`, async () => {
            stubFetch(403, 'User-Agent not allowed.\nMore text')
            await assert.rejects(lib(OPTIONS)[name](options), (e) => {
                assert.ok(e instanceof PodcastIndexError)
                assert.equal(e.code, 403)
                assert.equal(e.message, 'User-Agent not allowed.')
                assert.equal(e.body, undefined)
                return true
            })
        })

        it(`${name}() rejects with the reason of the signal`, async () => {
            const api = lib({ ...OPTIONS, fetch: stalledFetch })
            const controller = new AbortController()
            const { signal } = controller
            const reason = new Error('no longer needed')
            setTimeout(() => controller.abort(reason), 10)
            await assert.rejects(api[name](options, { signal }), (e) => {
                assert.equal(e, reason)
                return true
            })
        })

        it(`${name}() times out after its own timeoutMs`, async () => {
            const api = lib({ ...OPTIONS, fetch: stalledFetch })
            await assert.rejects(api[name](options, { timeoutMs: 10 }), (e) => {
                assert.ok(e instanceof PodcastIndexError)
                assert.equal(e.message, 'Request timed out after 10 ms.')
                assert.equal(e.cause.name, 'TimeoutError')
                return true
            })
        })
    }
})

describe('responses and errors', () => {
    it('resolves the parsed body on success', async () => {
        stubFetch(200, { status: 'true', feeds: [{ id: 1 }] })
        const api = lib(OPTIONS)
        assert.deepEqual(await api.searchByTerm({ q: 'x' }), {
            status: 'true',
            feeds: [{ id: 1 }],
        })
    })

    it('throws PodcastIndexError when status is "false"', async () => {
        stubFetch(400, { status: 'false', description: 'Feed url not found.' })
        const api = lib(OPTIONS)
        await assert.rejects(
            api.podcastsByFeedUrl({ url: 'http://nope' }),
            (e) => {
                assert.ok(e instanceof Error)
                assert.ok(e instanceof PodcastIndexError)
                assert.equal(e.code, 400)
                assert.equal(e.message, 'Feed url not found.')
                assert.deepEqual(e.body, {
                    status: 'false',
                    description: 'Feed url not found.',
                })
                return true
            },
        )
    })

    for (const [status, body, message] of [
        [401, { message: 'bad key' }, 'Request failed.'],
        [429, { error: 'rate limited' }, 'Request failed.'],
        [503, { error: 'down' }, 'Request failed.'],
        [500, { status: 'true' }, 'Request failed.'],
        [400, { status: false, description: 'Bad id.' }, 'Bad id.'],
        [404, null, 'Request failed.'],
        [302, { status: 'false', description: 'Not added.' }, 'Not added.'],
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
        [502, ' \n ', 'Request failed.'],
        [302, '<html>moved', '<html>moved'],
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

    it('keeps request headers echoed by the API out of the error', async () => {
        // Shape of the live API's 401 when the local clock is off
        for (const eol of ['\n', '\r\n']) {
            const text = [
                '',
                'X-Auth-Date header value is not within the time window.',
                '',
                'Headers Received',
                `  X-Auth-Key: ${KEY}`,
                '  Authorization: 0123abcd',
            ].join(eol)
            stubFetch(401, text)
            await assert.rejects(lib(OPTIONS).categoriesList(), (e) => {
                assert.equal(
                    e.message,
                    'X-Auth-Date header value is not within the time window.',
                )
                // console.error(err) prints the error's fields too
                assert.ok(!inspect(e).includes(KEY))
                assert.ok(!inspect(e).includes('0123abcd'))
                return true
            })
            // The full text stays available
            assert.equal((await lib(OPTIONS).api('x')).body, text)
        }
    })

    it('resolves a JSON 302, which the add endpoints document as success', async () => {
        const body = { status: 'true', feedId: 920666, existed: 'true' }
        stubFetch(302, body)
        const api = lib(OPTIONS)
        for (const call of [
            () => api.addByFeedUrl({ url: 'http://example.com/rss' }),
            () => api.addByItunesId({ id: 360084272 }),
            () => api.custom('add/byitunesid', { id: 1 }, { method: 'POST' }),
        ]) {
            assert.deepEqual(await call(), body)
        }
    })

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
        assert.equal(url, `${BASE}categories/list`)
        assert.equal(init.method, 'GET')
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
            // Other implementations of fetch have no cause
            [coded, 'Network error: ENOTFOUND'],
            // Its `code` is a number
            [
                new DOMException('Stopped.', 'AbortError'),
                'Network error: Stopped.',
            ],
            ['proxy down', 'Network error: proxy down'],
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
                    signal.addEventListener('abort', () =>
                        reject(new Error('The operation was aborted.')),
                    )
                }),
        })
        await assert.rejects(api.categoriesList(), (e) => {
            assert.equal(e.message, 'Request timed out after 1 ms.')
            assert.equal(e.cause.name, 'TimeoutError')
            return true
        })
    })

    for (const code of [
        'ETIMEDOUT',
        'UND_ERR_CONNECT_TIMEOUT',
        'UND_ERR_HEADERS_TIMEOUT',
        'UND_ERR_BODY_TIMEOUT',
    ]) {
        it(`reports ${code} from the transport as a timeout`, async () => {
            const coded = Object.assign(new Error('too slow'), { code })
            for (const [error, timeoutMs] of [
                [new TypeError('fetch failed', { cause: coded }), undefined],
                [new TypeError('fetch failed', { cause: coded }), 0],
                // As other implementations of fetch report it
                [coded, undefined],
            ]) {
                const api = lib({
                    ...OPTIONS,
                    timeoutMs,
                    fetch: () => Promise.reject(error),
                })
                await assert.rejects(api.categoriesList(), (e) => {
                    assert.ok(e instanceof PodcastIndexError)
                    assert.equal(e.message, `Request timed out (${code}).`)
                    assert.equal(e.code, undefined)
                    assert.equal(e.cause.name, 'TimeoutError')
                    assert.equal(e.cause.cause, error)
                    return true
                })
            }
        })
    }

    it('keeps the process alive until the timeout fires', async () => {
        // In a child process, because the test runner keeps this one alive
        const script = `
            const lib = require(${JSON.stringify(require.resolve('../index.js'))})
            const fetch = (url, { signal }) => new Promise((resolve, reject) => {
                signal.addEventListener('abort', () => reject(signal.reason))
            })
            lib({ key: 'k', secret: 's', userAgent: 'u', timeoutMs: 50, fetch })
                .categoriesList()
                .catch((e) => console.log(e.message))`
        const { stdout } = await execFile(process.execPath, ['-e', script])
        assert.equal(stdout, 'Request timed out after 50 ms.\n')
    })

    it('times out after 30 seconds by default and never with 0', async () => {
        const set = mock.method(globalThis, 'setTimeout')
        const clear = mock.method(globalThis, 'clearTimeout')
        const fetchMock = stubFetch(200, { status: 'true' })

        await lib(OPTIONS).categoriesList()
        assert.equal(set.mock.callCount(), 1)
        assert.equal(set.mock.calls[0].arguments[1], 30000)
        // A finished request must not hold the process open
        assert.equal(clear.mock.calls[0].arguments[0], set.mock.calls[0].result)

        await lib({ ...OPTIONS, timeoutMs: 0 }).categoriesList()
        assert.equal(set.mock.callCount(), 1)
        assert.equal(fetchMock.mock.calls[1].arguments[1].signal, undefined)
    })

    // Never answers, and rejects some time after its signal aborts
    const stalledFetch = (delay) =>
        mock.fn(
            (url, { signal }) =>
                new Promise((resolve, reject) => {
                    signal.addEventListener('abort', () =>
                        setTimeout(reject, delay, new Error('aborted')),
                    )
                }),
        )

    it("rejects with the signal's own reason when the caller aborts", async (t) => {
        const fetch = await localFetch(t, (req, res) => {
            res.writeHead(200)
            res.write('{"status":')
        })
        const api = lib({ ...OPTIONS, fetch })
        for (const timeoutMs of [undefined, 0]) {
            for (const call of [
                (settings) => api.categoriesList({}, settings),
                (settings) => api.podcastsBatchByGUID({ guids: [] }, settings),
                (settings) => api.custom('any/path', {}, settings),
            ]) {
                const controller = new AbortController()
                const { signal } = controller
                const reason = new Error('no longer needed')
                setTimeout(() => controller.abort(reason), 20)
                await assert.rejects(call({ signal, timeoutMs }), (e) => {
                    assert.equal(e, reason)
                    return true
                })
                assert.equal(getEventListeners(signal, 'abort').length, 0)
            }
        }
    })

    it('sends nothing when the signal is already aborted', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const signal = AbortSignal.abort()
        await assert.rejects(
            lib(OPTIONS).categoriesList({}, { signal }),
            (e) => {
                assert.equal(e, signal.reason)
                assert.equal(e.name, 'AbortError')
                return true
            },
        )
        assert.equal(fetchMock.mock.callCount(), 0)
    })

    it('stops listening to the signal when the request is done', async () => {
        const { signal } = new AbortController()
        stubFetch(200, { status: 'true' })
        await lib(OPTIONS).categoriesList({}, { signal })
        assert.equal(getEventListeners(signal, 'abort').length, 0)
        const fetch = () => Promise.reject(new TypeError('fetch failed'))
        await assert.rejects(
            lib({ ...OPTIONS, fetch }).categoriesList({}, { signal }),
            { message: 'Network error: fetch failed' },
        )
        assert.equal(getEventListeners(signal, 'abort').length, 0)
    })

    it('reports whichever comes first, the timeout or the abort', async () => {
        // The other one follows before fetch rejects
        const api = lib({ ...OPTIONS, fetch: stalledFetch(60) })
        const abortAfter = (delay) => {
            const controller = new AbortController()
            setTimeout(() => controller.abort('stop'), delay)
            return controller.signal
        }
        await assert.rejects(
            api.categoriesList({}, { signal: abortAfter(40), timeoutMs: 10 }),
            { message: 'Request timed out after 10 ms.' },
        )
        await assert.rejects(
            api.categoriesList({}, { signal: abortAfter(10), timeoutMs: 40 }),
            (e) => e === 'stop',
        )
    })

    it("lets one request override the client's timeoutMs", async () => {
        const set = mock.method(globalThis, 'setTimeout')
        stubFetch(200, { status: 'true' })
        const delays = async (clientTimeoutMs, timeoutMs) => {
            set.mock.resetCalls()
            const api = lib({ ...OPTIONS, timeoutMs: clientTimeoutMs })
            await api.categoriesList({}, { timeoutMs })
            return set.mock.calls.map((call) => call.arguments[1])
        }
        assert.deepEqual(await delays(100, 200), [200])
        assert.deepEqual(await delays(0, 200), [200])
        assert.deepEqual(await delays(100, 0), [])
        assert.deepEqual(await delays(100, undefined), [100])
    })

    it('rejects invalid request settings without sending', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        const api = lib(OPTIONS)
        for (const timeoutMs of [-1, 1.5, '10', null]) {
            await assert.rejects(
                api.categoriesList({}, { timeoutMs }),
                RangeError,
            )
        }
        for (const signal of [new AbortController(), 'stop', false]) {
            await assert.rejects(api.categoriesList({}, { signal }), {
                name: 'TypeError',
                message: 'signal must be an AbortSignal',
            })
        }
        assert.equal(fetchMock.mock.callCount(), 0)
        // The same as no signal, as in fetch
        await api.categoriesList({}, { signal: null })
        assert.equal(fetchMock.mock.callCount(), 1)
    })

    it('named methods ignore the settings that only custom() has', async () => {
        const fetchMock = stubFetch(200, { status: 'true' })
        await lib(OPTIONS).categoriesList({}, { method: 'POST', body: 'x' })
        const [, init] = fetchMock.mock.calls[0].arguments
        assert.equal(init.method, 'GET')
        assert.equal(init.body, undefined)
    })
})
