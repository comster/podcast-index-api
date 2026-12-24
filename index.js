const crypto = require('crypto')
const querystring = require('querystring')

//
// API docs: https://podcastindex-org.github.io/docs-api/#get-/search/byterm
//

// Error thrown for a failed API request. Carries the HTTP `code` (undefined when
// no full response arrived), the parsed `body` when the server sent JSON, and a
// `cause`: the original error for network failures, a TimeoutError for timeouts.
class PodcastIndexError extends Error {
    constructor(message, code, body, options) {
        super(message, options)
        this.name = 'PodcastIndexError'
        this.code = code
        this.body = body
    }
}

const SITE_URL = 'https://api.podcastindex.org/'
const BASE_API_URL = `${SITE_URL}api/1.0/`

const DEFAULT_TIMEOUT_MS = 30000
// Node's timers overflow above this and fire almost immediately
const MAX_TIMEOUT_MS = 2 ** 31 - 1
// Timeouts of the transport itself: Node's built-in fetch has limits of its own,
// such as 10 seconds to connect, whatever `timeoutMs` says
const TRANSPORT_TIMEOUT_CODES = [
    'ETIMEDOUT',
    'UND_ERR_CONNECT_TIMEOUT',
    'UND_ERR_HEADERS_TIMEOUT',
    'UND_ERR_BODY_TIMEOUT',
]

// Whether a query parameter is sent. `false` must not be: the API only checks that
// a flag is there, so `clean=false` would turn the filter on.
const isSent = (value) =>
    value !== undefined && value !== null && value !== false

// The parameters that are flags
const FLAGS = [
    'aponly',
    'clean',
    'desc',
    'fulltext',
    'newest',
    'podcast-value',
    'podcast-valueTimeSplit',
    'similar',
]

// The named methods. To add one, add its types to index.d.ts as well.
// - `path`: the endpoint
// - `args`: the options that the error for a v2-style call shows. For a method that
//   v2 had, its old arguments in their old order, under the API's names.
// - `defaults`: query parameters to send unless the caller sets them, or a function
//   that returns them for the caller's options. New methods have none, so the API's
//   own defaults apply, except to send what the spec requires.
// - `required`: an option that the method can't do without. Only for an endpoint that
//   answers as if nothing matched when it is missing; the others report an error.
// - `body`: the option to send as the JSON body of a POST request
// - `siteRoot`: whether the path is on the root of the site instead of under
//   `/api/1.0`. Such an endpoint needs no key, so the request isn't signed.
const ENDPOINTS = {
    searchByTerm: {
        path: 'search/byterm',
        args: 'q, val, clean, fulltext',
    },
    searchByTitle: {
        path: 'search/bytitle',
        args: 'q, val, clean, fulltext',
    },
    searchEpisodesByPerson: {
        path: 'search/byperson',
        args: 'q, fulltext',
    },
    searchMusicByTerm: {
        path: 'search/music/byterm',
        args: 'q, val, max, clean, fulltext',
    },

    // These two imitate Apple's iTunes API
    itunesSearch: {
        path: 'search',
        args: 'term',
        required: 'term',
        siteRoot: true,
    },
    itunesLookup: {
        path: 'lookup',
        args: 'id',
        required: 'id',
        // Required in the spec, although the API ignores it
        defaults: { entity: 'podcast' },
        siteRoot: true,
    },

    podcastsByFeedUrl: { path: 'podcasts/byfeedurl', args: 'url' },
    podcastsByFeedId: { path: 'podcasts/byfeedid', args: 'id' },
    podcastsByFeedItunesId: { path: 'podcasts/byitunesid', args: 'id' },
    podcastsByGUID: { path: 'podcasts/byguid', args: 'guid' },
    podcastsBatchByGUID: {
        path: 'podcasts/batch/byguid',
        args: 'guids',
        body: 'guids',
    },
    podcastsByTag: {
        path: 'podcasts/bytag',
        args: 'max, start_at',
        // The API rejects a request without either of its two tags
        defaults: (options) =>
            isSent(options['podcast-valueTimeSplit'])
                ? {}
                : { 'podcast-value': true },
    },
    podcastsByMedium: { path: 'podcasts/bymedium', args: 'medium' },
    podcastsTrending: {
        path: 'podcasts/trending',
        args: 'max, since, lang, cat, notcat',
        defaults: { max: 10 },
    },
    podcastsDead: { path: 'podcasts/dead' },

    addByFeedUrl: { path: 'add/byfeedurl', args: 'url, chash, itunesid' },
    addByItunesId: { path: 'add/byitunesid', args: 'id' },

    episodesByFeedId: {
        path: 'episodes/byfeedid',
        args: 'id, since, max, fulltext',
        // With `newest`, the API takes the `max` latest episodes of all the podcasts
        // together and then keeps the newest of each. A low `max` leaves out most of
        // the podcasts, so send the highest one that the API documents.
        defaults: ({ newest }) => ({ max: isSent(newest) ? 1000 : 10 }),
    },
    episodesByFeedUrl: {
        path: 'episodes/byfeedurl',
        args: 'url, since, max, fulltext',
        defaults: { max: 10 },
    },
    episodesByPodcastGUID: {
        path: 'episodes/bypodcastguid',
        args: 'guid, since, max, fulltext',
    },
    episodesByItunesId: {
        path: 'episodes/byitunesid',
        args: 'id, since, max, fulltext',
        defaults: { max: 10 },
    },
    episodesById: { path: 'episodes/byid', args: 'id, fulltext' },
    episodesByGUID: {
        path: 'episodes/byguid',
        args: 'guid, podcastguid, fulltext',
    },
    episodesLive: { path: 'episodes/live', args: 'max' },
    episodesRandom: {
        path: 'episodes/random',
        args: 'max, lang, cat, notcat, fulltext',
        defaults: { max: 1 },
    },

    recentFeeds: {
        path: 'recent/feeds',
        args: 'max, since, cat, lang, notcat',
        defaults: { max: 40 },
    },
    recentEpisodes: {
        path: 'recent/episodes',
        args: 'max, excludeString, before, fulltext',
        defaults: { max: 10 },
    },
    recentNewFeeds: {
        path: 'recent/newfeeds',
        args: 'max, since',
        defaults: { max: 20 },
    },
    recentNewValueFeeds: { path: 'recent/newvaluefeeds', args: 'max, since' },
    recentData: { path: 'recent/data', args: 'max, since' },
    recentSoundbites: {
        path: 'recent/soundbites',
        args: 'max',
        defaults: { max: 20 },
    },

    valueByFeedId: { path: 'value/byfeedid', args: 'id' },
    valueByFeedUrl: { path: 'value/byfeedurl', args: 'url' },
    valueByPodcastGUID: { path: 'value/bypodcastguid', args: 'guid' },
    valueByEpisodeGUID: {
        path: 'value/byepisodeguid',
        args: 'podcastguid, episodeguid',
    },
    valueBatchByEpisodeGUID: {
        path: 'value/batch/byepisodeguid',
        args: 'episodes',
        body: 'episodes',
    },

    statsCurrent: { path: 'stats/current' },

    categoriesList: { path: 'categories/list' },

    // One endpoint that takes either parameter
    hubPubNotifyById: { path: 'hub/pubnotify', args: 'id' },
    hubPubNotifyByUrl: { path: 'hub/pubnotify', args: 'url' },
}

// Add a query to a path, which may already have one
const withQuery = (path, query) => {
    const params = {}
    for (const [name, value] of Object.entries(query || {})) {
        if (!isSent(value)) continue
        // `querystring` would send an object such as a Date or URL as an empty value.
        // It would repeat the parameter for an array, and the API uses only the last.
        if (!['string', 'number', 'bigint', 'boolean'].includes(typeof value)) {
            throw new TypeError(
                `${name} must be a string, number or boolean. Pass a time as seconds since 1970, and a list, where the API takes one, as a string with commas.`,
            )
        }
        // The API's flags have no value, except `aponly`, which it ignores unless
        // the value is "true"
        params[name] = value === true && name !== 'aponly' ? '' : value
    }
    const added = querystring.stringify(params)
    if (!added) return path
    return path + (path.includes('?') ? '&' : '?') + added
}

// Return the body of a successful response, or throw a predictable error. The API
// can report a failure with HTTP 200, so check the body's own status as well.
const withResponse = ({ statusCode, body, isJson }) => {
    // The API documents a JSON 302 as a success of the add endpoints
    const httpOk = statusCode >= 200 && statusCode < 400
    const status = body?.status
    if (httpOk && isJson && status !== 'false' && status !== false) return body

    // Auth/WAF errors come back as plain text or HTML instead of JSON. Use only the
    // first line: the API can echo the key and signature further down.
    const message = isJson
        ? body?.description
        : body.trim().split(/\r?\n/, 1)[0]
    throw new PodcastIndexError(
        message || 'Request failed.',
        statusCode,
        isJson ? body : undefined,
    )
}

const timeoutError = (message, cause) =>
    new PodcastIndexError(message, undefined, undefined, {
        cause: new DOMException(message, { name: 'TimeoutError', cause }),
    })

// Turn whatever the transport threw into a predictable error
const transportError = (err) => {
    // The built-in fetch puts the code on the cause, others put it on the error. Only
    // strings, because the `code` of a DOMException is a number that says little.
    const code = [err?.cause?.code, err?.code].find(
        (value) => typeof value === 'string',
    )
    if (TRANSPORT_TIMEOUT_CODES.includes(code)) {
        return timeoutError(`Request timed out (${code}).`, err)
    }
    // The built-in fetch only says "fetch failed"; its cause says why
    const reason = code || err?.cause?.message || err?.message || String(err)
    return new PodcastIndexError(
        `Network error: ${reason}`,
        undefined,
        undefined,
        { cause: err },
    )
}

const checkTimeoutMs = (timeoutMs) => {
    if (
        !Number.isInteger(timeoutMs) ||
        timeoutMs < 0 ||
        timeoutMs > MAX_TIMEOUT_MS
    ) {
        throw new RangeError(
            `timeoutMs must be an integer from 0 to ${MAX_TIMEOUT_MS} (0 turns this limit off)`,
        )
    }
}

const isOptions = (value) =>
    typeof value === 'object' && value !== null && !Array.isArray(value)

const checkSettings = (settings) => {
    // A signal is an object too, but its place is in `{ signal }`
    if (
        !isOptions(settings) ||
        typeof settings.addEventListener === 'function'
    ) {
        throw new TypeError(
            'Expected the request settings as an object: { signal, timeoutMs }',
        )
    }
}

// Reject options that the API would ignore without an error
const checkOptions = (options) => {
    for (const name of ['signal', 'timeoutMs']) {
        if (options[name] !== undefined) {
            throw new TypeError(
                `${name} is not an option. Pass it in a second object: { ${name} }`,
            )
        }
    }
    if (options.fullText !== undefined) {
        throw new TypeError('The option is called fulltext, not fullText')
    }
}

// Build the named method for an entry of ENDPOINTS. `call` sends its request.
const createMethod = (name, endpoint, call) => {
    const {
        path,
        args = '',
        defaults = {},
        required,
        body: bodyOption,
        siteRoot,
    } = endpoint
    return async (...received) => {
        const [options = {}, settings = {}] = received
        // A v2-style call. Without this check, the API would answer some of them
        // as if the arguments had not been passed.
        if (
            received.length > 2 ||
            !isOptions(options) ||
            (received[0] === undefined && !isOptions(settings))
        ) {
            const example = args ? `{ ${args} }` : '{}'
            throw new TypeError(
                `Expected a single options object: ${name}(${example})`,
            )
        }

        checkSettings(settings)
        checkOptions(options)
        if (required && !isSent(options[required])) {
            throw new TypeError(`${name} needs the option ${required}`)
        }

        const query = { ...options }
        for (const flag of FLAGS) {
            // The API would take `clean=0` or `clean=` as a set flag
            if (query[flag] === 0 || query[flag] === '') query[flag] = false
        }
        const added =
            typeof defaults === 'function' ? defaults(query) : defaults
        for (const [option, value] of Object.entries(added)) {
            if (query[option] === undefined) query[option] = value
        }

        const { signal, timeoutMs } = settings
        const init = { signal, timeoutMs, siteRoot }
        if (bodyOption) {
            // Also without a body, so that the API reports what is missing
            init.method = 'POST'
            init.body = query[bodyOption]
            delete query[bodyOption]
        }
        return call(path, query, init)
    }
}

module.exports = (options) => {
    // Don't echo the arguments: a v2-style call passes the secret here
    if (typeof options !== 'object' || options === null) {
        throw new TypeError(
            'Expected a single options object: podcastIndexApi({ key, secret, userAgent })',
        )
    }
    const {
        key,
        secret,
        userAgent,
        timeoutMs: clientTimeoutMs = DEFAULT_TIMEOUT_MS,
        fetch: customFetch,
    } = options

    // A User-Agent is required: the API rejects requests with a missing or
    // generic/sample User-Agent, so callers must supply their own.
    if (!key || !secret || !userAgent) {
        throw new Error(
            'API Key, Secret, and User-Agent are required from https://api.podcastindex.org/',
        )
    }
    checkTimeoutMs(clientTimeoutMs)
    if (customFetch !== undefined && typeof customFetch !== 'function') {
        throw new TypeError('fetch must be a function')
    }
    try {
        new Headers({ 'User-Agent': userAgent, 'X-Auth-Key': key })
    } catch {
        // Don't pass the original on: its message can contain the key
        throw new TypeError(
            'key and userAgent must be valid HTTP header values (no line breaks, emoji or other non-Latin-1 characters)',
        )
    }

    // Request against the API, signed unless it goes to the site root. Resolves for
    // every HTTP response, with the body as text when it isn't JSON. Rejects when no
    // full response arrived, or with the reason of the caller's `signal` when that
    // aborts.
    const request = async (
        path,
        {
            method = 'GET',
            body,
            signal,
            timeoutMs = clientTimeoutMs,
            siteRoot = false,
        } = {},
    ) => {
        checkTimeoutMs(timeoutMs)
        if (signal != null && typeof signal.addEventListener !== 'function') {
            throw new TypeError('signal must be an AbortSignal')
        }
        if (signal?.aborted) throw signal.reason

        const url = (siteRoot ? SITE_URL : BASE_API_URL) + path
        const headers = { 'User-Agent': userAgent }
        if (!siteRoot) {
            const dt = new Date().getTime() / 1000
            headers['X-Auth-Date'] = String(dt)
            headers['X-Auth-Key'] = key
            headers.Authorization = crypto
                .createHash('sha1')
                .update(key + secret + dt)
                .digest('hex')
        }
        if (body !== undefined) headers['Content-Type'] = 'application/json'
        // Not inside the `try`: a body that can't be converted is no network error
        const json = JSON.stringify(body)
        // Throws a TypeError for an invalid method, or a body with GET or HEAD. In
        // `fetch`, the same error would look like a network error.
        new Request(url, { method, body: json })

        // Look up the global on each request so replacing it later still works
        const send = customFetch ?? fetch
        // One controller for the timeout and the caller's signal; whichever comes
        // first decides the error. Not AbortSignal.timeout(): its timer doesn't keep
        // the process alive, so the process could exit with the request pending.
        const controller =
            timeoutMs || signal ? new AbortController() : undefined
        let timedOut = false
        const onTimeout = () => {
            timedOut = !controller.signal.aborted
            controller.abort()
        }
        const onAbort = () => controller.abort(signal.reason)
        const timer = timeoutMs ? setTimeout(onTimeout, timeoutMs) : undefined
        signal?.addEventListener('abort', onAbort)
        let statusCode, text
        try {
            const response = await send(url, {
                method,
                headers,
                body: json,
                signal: controller?.signal,
            })
            statusCode = response.status
            text = await response.text()
        } catch (err) {
            if (!controller?.signal.aborted) throw transportError(err)
            if (!timedOut) throw signal.reason
            throw timeoutError(`Request timed out after ${timeoutMs} ms.`, err)
        } finally {
            clearTimeout(timer)
            // The caller may use the same signal for many requests
            signal?.removeEventListener('abort', onAbort)
        }
        try {
            return { statusCode, body: JSON.parse(text), isJson: true }
        } catch {
            return { statusCode, body: text, isJson: false }
        }
    }

    const api = async (path) => {
        const { statusCode, body } = await request(path)
        return { statusCode, body }
    }

    // What custom() and the named methods share. Not custom() itself, because
    // `siteRoot` is no setting for callers.
    const call = async (path, query, init) =>
        withResponse(await request(withQuery(path, query), init))

    const custom = async (path, query, settings = {}) => {
        checkSettings(settings)
        const {
            body,
            method = body === undefined ? 'GET' : 'POST',
            signal,
            timeoutMs,
        } = settings
        return call(path, query, { method, body, signal, timeoutMs })
    }

    const client = { api, custom }
    for (const [name, endpoint] of Object.entries(ENDPOINTS)) {
        client[name] = createMethod(name, endpoint, call)
    }
    return client
}

// Exposed so consumers can do `catch (e) { if (e instanceof PodcastIndexError) ... }`
module.exports.PodcastIndexError = PodcastIndexError
