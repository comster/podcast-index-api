# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.1.0]

### Added

- `itunesSearch({ term })` and `itunesLookup({ id })`, for the two endpoints that
  imitate Apple's iTunes API. They return podcasts from the Podcast Index in
  Apple's format, which helps when you move from that API. The API needs no key for
  them, so the library sends only your User-Agent. The README lists where they
  differ from Apple's API.
- The type `ItunesPodcast`, for one result of these two methods.

### Changed

- The `TypeError` for an array or object as an option no longer suggests that every
  option takes a list.
- The README now lists more changes for upgrades from 1.x: failed requests are no
  longer retried, `hubPubNotify` has a new name, four methods return fewer results by
  default than in 1.1.8 and older, and the third argument of `recentEpisodes` has a
  new meaning. See
  [Migrating to v2](https://github.com/comster/podcast-index-api#migrating-to-v2).

## [3.0.0]

**This version contains breaking changes**, and every caller has to be updated. See
[Migrating to v3](https://github.com/comster/podcast-index-api#migrating-to-v3)
for the old and new code.

### Changed (breaking)

- **The factory takes one options object:**
  `podcastIndexApi({ key, secret, userAgent })`. Positional arguments are
  removed; a v2-style call throws a `TypeError` that shows the new form.
- **Every named method takes one options object** with the API's own parameter
  names, such as `searchByTerm({ q: 'batman', max: 5 })`. Positional arguments
  are removed; a v2-style call rejects with a `TypeError` that shows the new
  form. Method names and default `max` values stay the same. The README lists the
  old and new form of every method.
- **`custom()` leaves out parameters that are `false`** and sends `true` as a flag
  without a value, except for `aponly`, which the API needs as `aponly=true`.
  Before, `clean: false` turned the filter on. An array or object as a value now
  rejects with a `TypeError`, because the API can't use what was sent for it.
- **Every failed request now rejects with `PodcastIndexError`.** Named methods
  and `custom()` reject on any status of 400 or higher and on a boolean
  `status: false`. Before, only HTTP 500 and `status: "false"` rejected, so a
  401, 429 or 503 with a JSON body looked like a success.
- **Network failures reject with `PodcastIndexError`** instead of a bare
  `TypeError: fetch failed`. `code` is `undefined` and the original error is in
  `cause`.
- **Requests time out after 30 seconds.** Before, the library set no limit.
  Change it with the `timeoutMs` option; `0` turns it off. The limits of
  Node's built-in `fetch`, such as 10 seconds to connect, still apply. For every
  timeout, `err.cause.name` is `'TimeoutError'`.
- **A key or User-Agent that is not a valid HTTP header value** makes the factory
  throw a `TypeError`. Before, each request rejected.
- **`api()` resolves for every HTTP response**, as documented. A body that is
  not JSON is returned as text instead of causing a rejection.
- **TypeScript: named methods resolve to typed responses** instead of `any`, so
  code that relied on `any` may no longer compile. `custom()` still resolves to
  `any`. Nothing changes at runtime.

### Added

- Methods for the 12 endpoints that had none: `searchMusicByTerm`,
  `podcastsByMedium`, `podcastsBatchByGUID`, `episodesByPodcastGUID`,
  `episodesByGUID`, `episodesLive`, `recentNewValueFeeds`, `recentData`,
  `valueByPodcastGUID`, `valueByEpisodeGUID`, `valueBatchByEpisodeGUID` and
  `statsCurrent`.
- Every parameter in the API docs can now be passed to the existing methods, such
  as `max`, `similar` and `aponly` for searches, `newest` and `enclosure` for
  episodes, and `podcast-valueTimeSplit` and `start_at` for `podcastsByTag`.
  Options that the library doesn't know are passed on to the API.
- `episodesByFeedId` sends `max: 1000` with `newest` unless you pass a `max`. With
  a low one, the API leaves out most of the podcasts.
- Settings for a single request, as the second argument of every named method:
  `signal` to cancel it and `timeoutMs`.
- A third argument for `custom()` with `method`, `body`, `signal` and
  `timeoutMs`, so it can send POST requests.
- `timeoutMs` option.
- `fetch` option to replace the global `fetch`, for example to use a proxy.
- Response and option types for every named method, generated from the official API
  spec and corrected where the live API differs. The common shapes are exported: `Podcast`,
  `Episode`, `Value`, `ValueDestination`, `Category`, `Person`, `Transcript`,
  `Soundbite` and `SocialInteract`.
- npm provenance: GitHub Actions now publishes each version from its git tag, so
  npm shows the commit and the workflow run that a package was built from.

### Fixed

- `fulltext` returns the full text. The library sent it as `fullText`, which the
  API ignores.
- A JSON `null` body no longer causes a `TypeError`.
- `custom()` accepts a path that already has a query. Before, it added a second
  `?`, which became part of the last parameter.
- The error message for a plain-text response is only its first line. The API
  repeats the request headers further down when the local clock is off, so the
  API key and signature could end up in logs.

## [2.0.0]

A modernization release. **This version contains breaking changes.**

### Changed (breaking)

- **Requires Node.js >= 22.** The library now uses the built-in global `fetch`
  instead of the `got` package, so it has **zero runtime dependencies**. An
  `engines` field enforces the minimum Node version.
- **A User-Agent is now required.** The third constructor argument used to be
  optional with a built-in default, but the Podcast Index API now rejects that
  default User-Agent. The factory throws if a User-Agent is not provided.
- **Errors are now `PodcastIndexError` instances** instead of plain objects.
  They are real `Error` subclasses (with stack traces and `instanceof` support)
  and still expose `.code` and `.message`, so existing `catch` blocks that read
  those fields keep working. A new `.body` field carries the parsed API error
  payload when available.

### Added

- Bundled **TypeScript declarations** (`index.d.ts`); no `@types` package
  needed. The `PodcastIndexError` class is exported for `instanceof` checks.
- An offline, mocked unit-test suite that runs without credentials or network
  access. The live integration tests are skipped automatically when
  `PODCASTINDEX_API_KEY` / `PODCASTINDEX_API_SECRET` are not set.

### Fixed

- `null`/`undefined` query parameters are now omitted from requests instead of
  being sent as empty strings (presence flags such as `fullText` are preserved).

## [1.1.10] and earlier

The 1.x line was built on the `got` HTTP client and progressively added support
for the Podcast Index endpoints (search by title, podcasts by GUID, stats,
generic `custom` access, and more). See the
[git history](https://github.com/comster/podcast-index-api/commits/master) for
details.

[3.1.0]: https://github.com/comster/podcast-index-api/releases/tag/v3.1.0
[3.0.0]: https://github.com/comster/podcast-index-api/releases/tag/v3.0.0
[2.0.0]: https://github.com/comster/podcast-index-api/releases/tag/v2.0.0
[1.1.10]: https://github.com/comster/podcast-index-api/releases/tag/v1.1.10
