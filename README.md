# Podcast Index API

> Lightweight, zero-dependency Node.js client for the [Podcast Index](https://podcastindex.org/) API.

[![npm](https://img.shields.io/npm/v/podcast-index-api?style=plastic)](https://npmjs.com/podcast-index-api)
[![node](https://img.shields.io/node/v/podcast-index-api)](https://nodejs.org/)
[![CI](https://github.com/comster/podcast-index-api/actions/workflows/ci.yml/badge.svg)](https://github.com/comster/podcast-index-api/actions/workflows/ci.yml)
[![Downloads](https://img.shields.io/npm/dw/podcast-index-api.svg)](https://npmjs.com/podcast-index-api)
[![Install size](https://packagephobia.now.sh/badge?p=podcast-index-api)](https://packagephobia.now.sh/result?p=podcast-index-api)

[Source](https://github.com/comster/podcast-index-api) | [npm](https://npmjs.com/podcast-index-api) | [API docs](https://podcastindex-org.github.io/docs-api/)

A thin, promise-based wrapper around every Podcast Index API endpoint. It has **no runtime dependencies** — it uses the built-in `fetch` and `crypto` from Node.js.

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
    const { feeds } = await api.searchByTerm('The Joe Rogan Experience')
    console.log(feeds[0].title)
}

main().catch(console.error)
```

### Options

| Option      | Required | Description                                                                                                                                               |
| ----------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `key`       | yes      | Your API key.                                                                                                                                             |
| `secret`    | yes      | Your API secret.                                                                                                                                          |
| `userAgent` | yes      | Identifies your app.                                                                                                                                      |
| `timeoutMs` | no       | How long to wait for a complete response, as a whole number of milliseconds. Defaults to `30000`; `0` turns this limit off. See [Timeouts](#timeouts).    |
| `fetch`     | no       | Replaces the global `fetch`, for example to go through a proxy or to stub requests in tests. It must honor the `signal` it is given for timeouts to work. |

The factory throws if a required option is missing or an option is invalid.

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

Every method returns a `Promise` that resolves to the parsed JSON response.

```js
// async / await
const results = await api.searchByTerm('Joe Rogan Experience')

// or with .then()
api.searchByTerm('Joe Rogan Experience').then((results) => {
    console.log(results)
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
| `episodesById`                                                 | `episode: []`        |

An empty array is truthy, so check for it with `Array.isArray`:

```js
const { feed } = await api.podcastsByFeedId(75075)
if (Array.isArray(feed)) {
    console.log('No such podcast')
} else {
    console.log(feed.title)
}
```

`podcastsByFeedUrl`, `episodesByFeedUrl`, `valueByFeedId` and `valueByFeedUrl` reject instead. The two value methods also reject when the feed exists but has no value block. See [Error handling](#error-handling). Other methods that return a list resolve with an empty list.

## Error handling

When a request fails, the method **rejects with a `PodcastIndexError`**, a real `Error` subclass. A request fails when:

- the HTTP status is 400 or higher
- the body has `status: "false"` (or `false`), which the API can send with HTTP 200 when nothing matches
- the body is empty or not JSON
- no complete response arrives, because of a network failure or a timeout

```js
const podcastIndexApi = require('podcast-index-api')
const { PodcastIndexError } = podcastIndexApi

try {
    await api.podcastsByFeedUrl('http://example.com/not-a-feed')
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

const { feeds } = await api.searchByTerm('batman')
const titles = feeds.map((feed: Podcast) => feed.title)
```

These names are exported for the common shapes: `Podcast`, `Episode`, `Value`, `ValueDestination`, `Category`, `Person`, `Transcript`, `Soundbite` and `SocialInteract`.

The response types are generated from the [official API spec](https://podcastindex-org.github.io/docs-api/) and corrected where the live API differs. Things to know:

- The top-level fields of a response are always there, except `nextStartAt` from `podcastsByTag`. The fields of a podcast or episode are optional, because the API doesn't send all of them for every feed or from every method.
- The [lookups that can find nothing](#lookups-that-find-nothing) are typed as the object or `[]`, so you have to check before you use the result.
- Fields that the API sends but the spec doesn't list are not in the types.
- `custom()` resolves to `any`, because it can call any endpoint.
- The library does not check responses against the types at runtime.

## Functions

- Custom
    - Use for endpoints that don't have a specific function or if the function doesn't accept an argument for a
      desired parameter.
        - `custom(path: String, queries: Object)`
- Search
    - `searchByTerm(q: String, val: String, clean: Boolean, fullText: Boolean)`
    - `searchByTitle(q: String, val: String, clean: Boolean, fullText: Boolean)`
    - `searchEpisodesByPerson(q: String, fullText: Boolean)`
- Podcasts
    - `podcastsByFeedUrl(feedUrl: String)`
    - `podcastsByFeedId(feedId: Number)`
    - `podcastsByFeedItunesId(itunesId: Number)`
    - `podcastsByGUID(guid: String)`
    - `podcastsByTag()`
    - `podcastsTrending(max: Number, since: Number, lang: String, cat: String, notcat: String)`
    - `podcastsDead()`
- Episodes
    - `episodesByFeedId(feedId: Number, since: Number, max: Number, fullText: Boolean)`
    - `episodesByFeedUrl(feedUrl: String, since: Number, max: Number, fullText: Boolean)`
    - `episodesByItunesId(itunesId: Number, since: Number, max: Number, fullText: Boolean)`
    - `episodesById(id: Number, fullText: Boolean)`
    - `episodesRandom(max: Number, lang: String, cat: String, notcat: String, fullText: Boolean)`
- Recent
    - `recentFeeds(max: Number, since: Number, cat: String, lang: String, notcat: String)`
    - `recentEpisodes(max: Number, excludeString: String, before: Number, fullText: Boolean)`
    - `recentNewFeeds(max: Number, since: Number)`
    - `recentSoundbites(max: Number)`
- Value
    - `valueByFeedUrl(feedUrl: String)`
    - `valueByFeedId(feedId: Number)`
- Categories
    - `categoriesList()`
- Notify Hub
    - `hubPubNotifyById(feedId: Number)`
    - `hubPubNotifyByUrl(feedUrl: String)`
- Add
    - `addByFeedUrl(feedUrl: String, chash: String, itunesId: Number)`
    - `addByItunesId(itunesId: Number)`

## Migrating to v3

v3.0.0 is not released yet. Breaking changes so far:

- **The factory takes one options object.** Positional arguments throw a `TypeError`.

    ```js
    // v2
    const api = podcastIndexApi(key, secret, userAgent)
    // v3
    const api = podcastIndexApi({ key, secret, userAgent })
    ```

- **Every failed request rejects with a `PodcastIndexError`.** In v2, a 401, 429 or 503 with a JSON body resolved like a success, and a network failure rejected with a plain `TypeError`. See [Error handling](#error-handling).
- **Requests time out after 30 seconds.** Set `timeoutMs` to change this. See [Timeouts](#timeouts).
- **`api(path)` resolves for every HTTP response**, with `body` as text when it is not JSON. In v2 it rejected in that case.
- **TypeScript: named methods resolve to typed responses.** In v2 they resolved to `any`, so the compiler may now report code that it accepted before. See [TypeScript](#typescript).

## Migrating to v2

v2.0.0 modernized the library. Breaking changes:

- **Node.js >= 22 is required.** The library now uses the built-in `fetch`; the `got` dependency was removed, so there are zero runtime dependencies.
- **A User-Agent is now required.** It used to be optional with a built-in default, but the API now blocks that default, so pass your own. In v2 it is the third argument; from v3 on it is the `userAgent` option.
- **Errors are now `PodcastIndexError` instances** (still carrying `.code` and `.message`, now also `.body`). Existing code that catches errors and reads `err.code` / `err.message` keeps working.

See the [CHANGELOG](./CHANGELOG.md) for full details.

## License

[MIT](./license)
