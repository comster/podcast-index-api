# Podcast Index API

> Lightweight, zero-dependency Node.js client for the [Podcast Index](https://podcastindex.org/) API.

[![npm](https://img.shields.io/npm/v/podcast-index-api?style=plastic)](https://npmjs.com/podcast-index-api)
[![node](https://img.shields.io/node/v/podcast-index-api)](https://nodejs.org/)
[![CI](https://github.com/comster/podcast-index-api/actions/workflows/ci.yml/badge.svg)](https://github.com/comster/podcast-index-api/actions/workflows/ci.yml)
[![Downloads](https://img.shields.io/npm/dw/podcast-index-api.svg)](https://npmjs.com/podcast-index-api)
[![Install size](https://packagephobia.now.sh/badge?p=podcast-index-api)](https://packagephobia.now.sh/result?p=podcast-index-api)

[Source](https://github.com/comster/podcast-index-api) | [npm](https://npmjs.com/podcast-index-api) | [API docs](https://podcastindex-org.github.io/docs-api/)

A thin, promise-based wrapper around the Podcast Index API, with a method for each of its 37 endpoints under `/api/1.0` and for the two that [imitate Apple's iTunes API](#replacements-for-apples-itunes-api). A few others [have no method](#endpoints-without-a-method). It has **no runtime dependencies** — it uses the built-in `fetch` and `crypto` from Node.js.

## Requirements

- **Node.js >= 22** — the library uses the global `fetch`.
- **API credentials** — a free key/secret from <https://api.podcastindex.org/>.
- **A User-Agent** that identifies your app. The API rejects requests that omit it or use a generic/sample value, so you must supply your own.

## Installation

```sh
npm install podcast-index-api
```

## Quick start

```js
const podcastIndexApi = require('podcast-index-api')

const api = podcastIndexApi({
    key: process.env.PODCAST_INDEX_KEY,
    secret: process.env.PODCAST_INDEX_SECRET,
    userAgent: 'my-app/1.0 (https://example.com)', // your own User-Agent
})

async function main() {
    const { feeds } = await api.searchByTerm({ q: 'The Joe Rogan Experience' })
    console.log(feeds[0].title)
}

main().catch(console.error)
```

### Options

| Option      | Required | Description                                                                                                                                                                |
| ----------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `key`       | yes      | Your API key.                                                                                                                                                              |
| `secret`    | yes      | Your API secret.                                                                                                                                                           |
| `userAgent` | yes      | Identifies your app.                                                                                                                                                       |
| `timeoutMs` | no       | How long to wait for a complete response, as a whole number of milliseconds. Defaults to `30000`; `0` turns this limit off. See [Timeouts](#timeouts).                     |
| `fetch`     | no       | Replaces the global `fetch`, for example to go through a proxy or to stub requests in tests. It must honor the `signal` it is given for timeouts and cancellation to work. |

The factory throws if a required option is missing or an option is invalid. A single request can have [its own `timeoutMs`](#request-settings).

### Timeouts

`timeoutMs` limits the whole request. Node's built-in `fetch` also has limits of its own, which apply even when `timeoutMs` is `0` or higher than they are:

- 10 seconds to connect
- 300 seconds to receive the response headers
- 300 seconds between two chunks of the body

To change those, pass a `fetch` that uses your own [undici](https://undici.nodejs.org/) dispatcher:

```js
const { Agent, fetch } = require('undici') // npm install undici

const dispatcher = new Agent({
    connect: { timeout: 60_000 },
    headersTimeout: 0, // no limit
    bodyTimeout: 0, // no limit
})

const api = podcastIndexApi({
    key,
    secret,
    userAgent,
    timeoutMs: 600_000,
    fetch: (url, init) => fetch(url, { ...init, dispatcher }),
})
```

### ESM / `import`

The package is CommonJS, but it works from ES modules (and TypeScript) via a default import:

```js
import podcastIndexApi from 'podcast-index-api'

const api = podcastIndexApi({ key, secret, userAgent })

// the error class is available on the default import:
const { PodcastIndexError } = podcastIndexApi
```

## Usage

Every named method takes one object with options and returns a `Promise` that resolves to the parsed JSON response:

```js
await api.searchByTerm({ q: 'batman', max: 5, similar: true })
await api.podcastsByFeedId({ id: 75075 })
await api.recentFeeds({ max: 10, lang: 'en', cat: 'news' })
await api.categoriesList()
```

The options have the same names as the parameters in the [API docs](https://podcastindex-org.github.io/docs-api/), such as `itunesid`, `fulltext` and `podcast-value`. See [Methods](#methods) for the full list.

- **Flags** such as `fulltext` and `clean`: `true` sends the flag, and `false` leaves it out, as do `0` and `''`.
- **Other values** are strings or numbers. Pass a list as one string with commas, such as `cat: 'News,Comedy'`, and a time as seconds since 1970. An array, `Date` or `URL` object makes the method reject with a `TypeError`.
- **`undefined`** is the same as leaving the option out. **`null`** sends nothing, not even the default of this library.
- **Unknown options** are passed on to the API, so you can use a new parameter right away. Only `signal` and `timeoutMs`, which are [request settings](#request-settings), and `fullText`, the old name of `fulltext`, reject with a `TypeError`.
- **Positional arguments**, as in v2, make the method reject with a `TypeError` that shows the new form.

### Request settings

Every named method takes a second object with settings for that request:

| Setting     | Description                                                           |
| ----------- | --------------------------------------------------------------------- |
| `signal`    | An `AbortSignal` that cancels the request.                            |
| `timeoutMs` | Replaces the client's `timeoutMs` for this request. `0` turns it off. |

```js
// In an HTTP server: stop when the client disconnects
const controller = new AbortController()
res.once('close', () => controller.abort())

const results = await api.searchByTerm(
    { q: 'batman' },
    { signal: controller.signal, timeoutMs: 5000 },
)
```

When the signal aborts, the method rejects with the signal's own `reason`, by default a `DOMException` named `AbortError`. That is not a `PodcastIndexError`.

### Any endpoint

`custom(path, query, settings)` calls any path under `/api/1.0`. The query follows the same rules as the options above, except that there are no defaults and that `0` and `''` are always sent. The path can also have a query of its own. The settings can also have a `method` and a `body`, which is sent as JSON. With a `body`, the method defaults to `POST`.

```js
await api.custom('search/byterm', { q: 'batman', fulltext: true })
await api.custom('podcasts/batch/byguid', null, {
    body: ['917393e3-1b1e-5cef-ace4-edaa54e1f810'],
})
```

## Return values

Methods resolve to the **raw JSON returned by the Podcast Index API** — the library does not reshape it. See the [official API docs](https://podcastindex-org.github.io/docs-api/) for the fields each endpoint returns. For example, `searchByTerm` resolves to something like:

```jsonc
{
    "status": "true",
    "feeds": [{ "id": 550168, "title": "The Joe Rogan Experience" /* ... */ }],
    "count": 8,
    "query": "The Joe Rogan Experience",
}
```

### Lookups that find nothing

These methods **resolve with an empty array in place of the object** when nothing matches, because that is what the API returns:

| Method                                                         | When nothing matches |
| -------------------------------------------------------------- | -------------------- |
| `podcastsByFeedId`, `podcastsByFeedItunesId`, `podcastsByGUID` | `feed: []`           |
| `episodesById`, `episodesByGUID`                               | `episode: []`        |
| `episodesByPodcastGUID`, `valueByPodcastGUID`                  | `feed: []`           |

An empty array is truthy, so check for it with `Array.isArray`:

```js
const { feed } = await api.podcastsByFeedId({ id: 75075 })
if (Array.isArray(feed)) {
    console.log('No such podcast')
} else {
    console.log(feed.title)
}
```

The last two have `feed` only when no podcast has the GUID. It then replaces `items` and `count`, or `value`, so check for `feed` first.

These methods **reject** instead:

- `podcastsByFeedUrl`, `episodesByFeedUrl`, `valueByFeedId`, `valueByFeedUrl` and `valueByEpisodeGUID`
- `podcastsBatchByGUID` and `valueBatchByEpisodeGUID`, when nothing in the list matches. When only some of it does, they resolve with those results and `allFound: false`.
- `valueByFeedId`, `valueByFeedUrl`, `valueByPodcastGUID` and `valueByEpisodeGUID`, when the podcast or episode exists but has no value block. `valueBatchByEpisodeGUID` leaves such episodes out, so its list can be empty.

See [Error handling](#error-handling). Other methods that return a list resolve with an empty list.

## Error handling

When a request fails, the method **rejects with a `PodcastIndexError`**, a real `Error` subclass. A request fails when:

- the HTTP status is 400 or higher
- the body has `status: "false"` (or `false`), which the API can send with HTTP 200 when nothing matches
- the body is empty or not JSON
- no complete response arrives, because of a network failure or a timeout

Two cases reject with something else: a request that you cancel, with [the signal's reason](#request-settings), and a call with invalid arguments, with a `TypeError` or `RangeError`.

```js
const podcastIndexApi = require('podcast-index-api')
const { PodcastIndexError } = podcastIndexApi

try {
    await api.podcastsByFeedUrl({ url: 'http://example.com/not-a-feed' })
} catch (err) {
    if (err instanceof PodcastIndexError) {
        console.error(err.message) // e.g. "Feed url not found."
        console.error(err.code) // HTTP status code, e.g. 400
        console.error(err.body) // parsed JSON error payload, when available
        console.error(err.cause) // underlying error, for network failures and timeouts
    }
}
```

`message` is the API's own description when there is one, then the first line of a plain-text body, then `Request failed.` The rest of a plain-text body is left out because the API can repeat your key and request signature in it. To see all of it, use `api(path)`, and take care not to log it.

`code` is `undefined` when no complete response arrived. To tell a timeout from another network failure, check the cause:

```js
if (err.cause?.name === 'TimeoutError') {
    // took longer than timeoutMs, or than a limit of fetch itself
}
```

For a limit of `fetch` itself, `err.cause.cause` is the error that `fetch` threw.

> The low-level `api(path)` method does **not** reject on API errors. It resolves with `{ statusCode, body }` for every HTTP response, with `body` as text when it is not JSON, and rejects only when no complete response arrived. Use the named methods (or `custom`) for normal use.

## TypeScript

Type declarations ship with the package — no `@types` package needed. You get autocomplete for every method, its parameters and its response, with the API's own field descriptions.

```ts
import podcastIndexApi from 'podcast-index-api' // needs esModuleInterop
// or: import podcastIndexApi = require('podcast-index-api')
import type { Podcast } from 'podcast-index-api'

const api = podcastIndexApi({ key, secret, userAgent })

const { feeds } = await api.searchByTerm({ q: 'batman' })
const titles = feeds.map((feed: Podcast) => feed.title)
```

These names are exported for the common shapes: `Podcast`, `Episode`, `Value`, `ValueDestination`, `Category`, `Person`, `Transcript`, `Soundbite`, `SocialInteract` and `ItunesPodcast`.

The response types are generated from the [official API spec](https://podcastindex-org.github.io/docs-api/) and corrected where the live API differs. Things to know:

- The top-level fields of a response are always there, except where the type marks them as optional, such as `nextStartAt` from `podcastsByTag`. The fields of a podcast or episode are optional, because the API doesn't send all of them for every feed or from every method.
- The [lookups that can find nothing](#lookups-that-find-nothing) are typed as the object or `[]`, so you have to check before you use the result.
- Fields that the API sends but the spec doesn't list are not in the types.
- An option that isn't in the types is an error, which catches typos. For a parameter that is newer than the types, use `custom()`. It can't reach the endpoints of `itunesSearch` and `itunesLookup`, so for those two, pass the options `as any`.
- `custom()` resolves to `any`, because it can call any endpoint under `/api/1.0`.
- The library does not check responses against the types at runtime.

## Methods

A `?` marks an option that you can leave out, and `=` shows the value that this library then sends.

### Search

- `searchByTerm({ q, val?, max?, aponly?, clean?, similar?, fulltext? })`
- `searchByTitle({ q, val?, max?, clean?, similar?, fulltext? })`
- `searchEpisodesByPerson({ q, max?, fulltext? })`
- `searchMusicByTerm({ q, val?, max?, aponly?, clean?, fulltext? })`
    - The API ignored `aponly` here when last checked.

### Replacements for Apple's iTunes API

These two help you move from [Apple's API](https://performance-partners.apple.com/search-api). They return podcasts from the Podcast Index in Apple's format, as `{ resultCount, results }`:

```js
const { results } = await api.itunesSearch({ term: 'batman' })
console.log(results[0].collectionName, results[0].feedUrl)
```

- `itunesSearch({ term })`
    - It finds only podcasts that have an iTunes ID. `searchByTerm` finds the others too.
    - The API ignores Apple's other parameters, such as `limit`. When last checked, it returned up to 60 results, whatever the limit.
- `itunesLookup({ id, entity = 'podcast' })`
    - `id` is one iTunes ID, such as `1636765656` or `'id1636765656'`. For a list of IDs, the API finds nothing.
    - You always get the podcast itself, because the API ignores `entity`. For its episodes, use `episodesByItunesId`.

Unlike in Apple's API, `releaseDate` is the time of your request, not the date of the latest episode.

Both resolve with `resultCount: 0` and an empty `results` when nothing matches. The API gives the same answer when `term` or `id` is missing, so the library rejects such a call with a `TypeError`. The API needs no key for them, so the library sends only your User-Agent. They are outside `/api/1.0`, so `custom()` can't reach them.

### Podcasts

- `podcastsByFeedUrl({ url })`
- `podcastsByFeedId({ id })`
- `podcastsByFeedItunesId({ id })`
- `podcastsByGUID({ guid })`
- `podcastsBatchByGUID({ guids })`
    - `guids` is an array of podcast GUIDs.
- `podcastsByTag({ 'podcast-value'?, 'podcast-valueTimeSplit'?, max?, start_at? })`
    - Without `podcast-valueTimeSplit`, `podcast-value` is sent by default.
    - With only `podcast-valueTimeSplit`, the API returns the `value` of each podcast as a JSON string, and no `total`.
- `podcastsByMedium({ medium, max? })`
    - The API ignored `max` here when last checked: `music` returned all 8,774 podcasts, about 10 MB.
- `podcastsTrending({ max = 10, since?, lang?, cat?, notcat? })`
- `podcastsDead()`

### Episodes

- `episodesByFeedId({ id, since?, max = 10, enclosure?, fulltext?, newest? })`
    - `id` can also be a string of up to 200 IDs, separated by commas. `max` counts the episodes of all of them together.
    - With `newest`, you get only the latest episode of each podcast, and `max` is 1000 by default. The API looks for them in the `max` latest episodes of all the podcasts together, so it leaves out podcasts that have none there. The more IDs you pass, the more are missing: with 12 IDs we got all 12, with 200 only 8. For a complete result, pass a few IDs at a time.
- `episodesByFeedUrl({ url, since?, max = 10, fulltext? })`
- `episodesByPodcastGUID({ guid, since?, max?, fulltext? })`
- `episodesByItunesId({ id, since?, max = 10, enclosure?, fulltext? })`
- `episodesById({ id, fulltext? })`
- `episodesByGUID({ guid, podcastguid?, feedid?, feedurl?, fulltext? })`
    - The API needs `podcastguid`, `feedid` or `feedurl` as well as `guid`.
- `episodesLive({ max? })`
- `episodesRandom({ max = 1, lang?, cat?, notcat?, fulltext? })`

### Recent

- `recentFeeds({ max = 40, since?, lang?, cat?, notcat? })`
- `recentEpisodes({ max = 10, excludeString?, before?, fulltext? })`
- `recentNewFeeds({ max = 20, since?, feedid?, desc? })`
- `recentNewValueFeeds({ max?, since? })`
- `recentData({ max?, since? })`
- `recentSoundbites({ max = 20 })`

### Value

- `valueByFeedId({ id })`
- `valueByFeedUrl({ url })`
- `valueByPodcastGUID({ guid })`
- `valueByEpisodeGUID({ podcastguid, episodeguid })`
- `valueBatchByEpisodeGUID({ episodes })`
    - `episodes` maps podcast GUIDs to arrays of episode GUIDs: `{ [podcastguid]: [episodeguid, ...] }`.

### Stats and categories

- `statsCurrent()`
- `categoriesList()`

### Changing the index

These write to the public index. The `add` methods need an API key with write permission.

- `addByFeedUrl({ url, chash?, itunesid? })`
- `addByItunesId({ id })`
- `hubPubNotifyById({ id })`
- `hubPubNotifyByUrl({ url })`

### Endpoints without a method

- The files under `/static`. They are on other hosts, so `custom()` can't reach them either. They need no signature, so you can use `fetch`.
- The `POST` forms of `add/byfeedurl` and `add/byitunesid`, which do the same as the `GET` forms that the methods use.

## Migrating to v3

v3.0.0 changes how you call the library, so every caller has to be updated. Breaking changes:

- **The factory takes one options object.** Positional arguments throw a `TypeError`.

    ```js
    // v2
    const api = podcastIndexApi(key, secret, userAgent)
    // v3
    const api = podcastIndexApi({ key, secret, userAgent })
    ```

    It also throws a `TypeError` for a key or User-Agent that is not a valid HTTP header value, such as one with an emoji or with a line break in the middle. In v2, each request rejected instead. A line break or space at the start or end is not reported, but in the key or secret it makes the signature wrong, so trim values that you read from a file.

- **Every named method takes one options object**, with the API's own parameter names. The method names are the same. A call with positional arguments rejects with a `TypeError` that shows the new form.

    | v2                                                     | v3                                                         |
    | ------------------------------------------------------ | ---------------------------------------------------------- |
    | `searchByTerm(q, val, clean, fullText)`                | `searchByTerm({ q, val, clean, fulltext })`                |
    | `searchByTitle(q, val, clean, fullText)`               | `searchByTitle({ q, val, clean, fulltext })`               |
    | `searchEpisodesByPerson(q, fullText)`                  | `searchEpisodesByPerson({ q, fulltext })`                  |
    | `podcastsByFeedUrl(feedUrl)`                           | `podcastsByFeedUrl({ url })`                               |
    | `podcastsByFeedId(feedId)`                             | `podcastsByFeedId({ id })`                                 |
    | `podcastsByFeedItunesId(itunesId)`                     | `podcastsByFeedItunesId({ id })`                           |
    | `podcastsByGUID(guid)`                                 | `podcastsByGUID({ guid })`                                 |
    | `podcastsTrending(max, since, lang, cat, notcat)`      | `podcastsTrending({ max, since, lang, cat, notcat })`      |
    | `episodesByFeedId(feedId, since, max, fullText)`       | `episodesByFeedId({ id, since, max, fulltext })`           |
    | `episodesByFeedUrl(feedUrl, since, max, fullText)`     | `episodesByFeedUrl({ url, since, max, fulltext })`         |
    | `episodesByItunesId(itunesId, since, max, fullText)`   | `episodesByItunesId({ id, since, max, fulltext })`         |
    | `episodesById(id, fullText)`                           | `episodesById({ id, fulltext })`                           |
    | `episodesRandom(max, lang, cat, notcat, fullText)`     | `episodesRandom({ max, lang, cat, notcat, fulltext })`     |
    | `recentFeeds(max, since, cat, lang, notcat)`           | `recentFeeds({ max, since, cat, lang, notcat })`           |
    | `recentEpisodes(max, excludeString, before, fullText)` | `recentEpisodes({ max, excludeString, before, fulltext })` |
    | `recentNewFeeds(max, since)`                           | `recentNewFeeds({ max, since })`                           |
    | `recentSoundbites(max)`                                | `recentSoundbites({ max })`                                |
    | `valueByFeedId(feedId)`                                | `valueByFeedId({ id })`                                    |
    | `valueByFeedUrl(feedUrl)`                              | `valueByFeedUrl({ url })`                                  |
    | `addByFeedUrl(feedUrl, chash, itunesId)`               | `addByFeedUrl({ url, chash, itunesid })`                   |
    | `addByItunesId(itunesId)`                              | `addByItunesId({ id })`                                    |
    | `hubPubNotifyById(feedId)`                             | `hubPubNotifyById({ id })`                                 |
    | `hubPubNotifyByUrl(feedUrl)`                           | `hubPubNotifyByUrl({ url })`                               |

    `podcastsByTag()`, `podcastsDead()` and `categoriesList()` still work without arguments. Default `max` values are the same as in v2.

- **`fulltext` now works.** v2 sent it as `fullText`, which the API ignores, so you always got shortened descriptions. If you already set it, you now get the longer text.
- **`custom()` leaves out parameters that are `false` and sends `true` as a flag without a value.** v2 sent `clean=false`, which the API treats as `clean`. To send the text itself, pass `'false'` or `'true'`. Arrays and objects now reject with a `TypeError`; v2 repeated the parameter for an array and sent an object as an empty value.

    ```js
    // v2
    await api.custom('search/byterm', clean ? { q, clean: '' } : { q })
    await api.custom('podcasts/trending', { cat: ['News', 'Comedy'] })
    // v3: Boolean(), because `0` and `''` are sent and turn the filter on
    await api.custom('search/byterm', { q, clean: Boolean(clean) })
    await api.custom('podcasts/trending', { cat: 'News,Comedy' })
    ```

- **Every failed request rejects with a `PodcastIndexError`.** In v2, a 401, 429 or 503 with a JSON body resolved like a success, and a network failure rejected with a plain `TypeError`. See [Error handling](#error-handling).

    ```js
    // v2
    try {
        const { feeds, description } = await api.searchByTerm('batman')
        if (!feeds) console.error(description) // a 401, 429 or 503
    } catch (err) {
        if (err instanceof PodcastIndexError) console.error(err.code)
        else console.error('Network failure')
    }
    // v3
    try {
        const { feeds } = await api.searchByTerm({ q: 'batman' })
    } catch (err) {
        if (!(err instanceof PodcastIndexError)) throw err // invalid arguments
        // A 401, 429 or 503 ends up here too
        console.error(err.code ?? 'Network failure or timeout')
    }
    ```

    For a plain-text error, `message` is now only the first line of the response. In v2 it was the whole text, which can contain your key.

- **Requests time out after 30 seconds.** v2 set no limit of its own. Set `timeoutMs` to change this. See [Timeouts](#timeouts).

    ```js
    // v2
    const api = podcastIndexApi(key, secret, userAgent)
    // v3, without a limit
    const api = podcastIndexApi({ key, secret, userAgent, timeoutMs: 0 })
    ```

- **`api(path)` resolves for every HTTP response**, with `body` as text when it is not JSON. In v2 it rejected in that case. It still rejects for a network failure or a timeout.

    ```js
    // v2
    try {
        const { statusCode, body } = await api.api('stats/current')
    } catch (err) {
        console.error(err.code, err.message) // not JSON, or a network failure
    }
    // v3
    try {
        const { statusCode, body } = await api.api('stats/current')
        if (typeof body === 'string') console.error(statusCode, body) // not JSON
    } catch (err) {
        console.error(err.message) // a network failure or timeout
    }
    ```

- **TypeScript: named methods resolve to typed responses.** In v2 they resolved to `any`, so the compiler may now report code that it accepted before. See [TypeScript](#typescript).

    ```ts
    // v2
    const { feed } = await api.podcastsByFeedId(75075)
    console.log(feed.title)
    // v3: `feed` is `[]` when there is no such podcast
    const { feed } = await api.podcastsByFeedId({ id: 75075 })
    if (!Array.isArray(feed)) console.log(feed.title)
    ```

## Migrating to v2

If you are still on 1.x, also read the [changes in 2.0.0](./CHANGELOG.md#200) and these notes.

**Failed requests are no longer retried.** 1.x repeated a request up to two times after a network failure or a status such as 429, 500 or 503. Since v2, the library sends each request once. If you need retries, repeat the call yourself.

**`hubPubNotify(feedId, update)` from 1.1.9 is gone.** Use `hubPubNotifyById(feedId)` in v2 and `hubPubNotifyById({ id })` in v3. There is no `update` anymore.

**From 1.1.8 or older, you also get fewer results by default.** Those versions sent no `max` for these methods, and the API then returned 40 items when last checked. To keep that, pass a `max` of 40:

| Method               | Default now | 40 items in v2                     | 40 items in v3                        |
| -------------------- | ----------- | ---------------------------------- | ------------------------------------- |
| `episodesByFeedId`   | 10 episodes | `episodesByFeedId(id, null, 40)`   | `episodesByFeedId({ id, max: 40 })`   |
| `episodesByFeedUrl`  | 10 episodes | `episodesByFeedUrl(url, null, 40)` | `episodesByFeedUrl({ url, max: 40 })` |
| `episodesByItunesId` | 10 episodes | `episodesByItunesId(id, null, 40)` | `episodesByItunesId({ id, max: 40 })` |
| `recentNewFeeds`     | 20 podcasts | `recentNewFeeds(40)`               | `recentNewFeeds({ max: 40 })`         |

**From 1.1.8 or older, the third argument of `recentEpisodes` has a new meaning.** It was `excludeBlank` and is now `before`, an episode ID. If you pass `true` as `before`, nothing is excluded and you get no error. The API docs don't list `excludeBlank`, but it still worked when last checked:

```js
// 1.1.8
await api.recentEpisodes(10, null, true)
// v2 and v3
await api.custom('recent/episodes', { max: 10, excludeBlank: true })
```

## License

[MIT](./license)
