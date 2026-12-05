# CLAUDE.md

Guidance for coding agents (and humans) contributing to this repository.

## What this is

A lightweight, zero-dependency Node.js client for the
[Podcast Index API](https://podcastindex-org.github.io/docs-api/).

- `index.js` is the whole implementation.
- `index.d.ts` holds the hand-maintained TypeScript types.
- `README.md` covers usage, including ESM interop.

## Hard rules

- **CommonJS**, not ESM: use `require` / `module.exports`.
- **Zero runtime dependencies.** `dependencies` in `package.json` stays empty;
  add dev dependencies only. Use Node built-ins (global `fetch`, `crypto`,
  `querystring`) instead of packages.
- **Node >= 22** (see `engines`).
- Keep `index.d.ts` in sync with every public API change in `index.js`.
- Note user-visible changes in `CHANGELOG.md`.
- Never commit real API keys or secrets.

## Formatting

Prettier, configured by `.prettierrc.json` (4-space indent, no semicolons,
single quotes) and `.prettierignore`. Run `npm ci` once so the scripts use the
pinned Prettier (they call `npx prettier`, which otherwise fetches the latest),
then `npm run format` before committing.

## Verification gate

Mirrors `prepublishOnly`; run it before every commit:

```sh
npm run format:check && npm test
```

Jest runs everything under `test/`:

- `test/unit.js` is offline and stubs `fetch`.
- `test/api.js` hits the live API and skips itself unless both
  `PODCASTINDEX_API_KEY` and `PODCASTINDEX_API_SECRET` are set, so the gate is
  green offline.

## CI

- `.github/workflows/ci.yml` (GitHub Actions) runs the gate with `npm ci` on
  Node 22 and 24, on pushes to `master` and on pull requests. It passes the API
  secrets to `npm test`, so when they are configured CI also runs the live
  suite and can fail on API outages or data drift that the offline gate misses.
- `.gitlab-ci.yml` is a legacy pipeline: its `test` job uses Node 24 only and
  `allow_failure: true`, and its `deploy` job runs `npm publish` on every
  non-tag push to any branch. **Do not push to a GitLab remote**; publishing is
  a maintainer action.

## Layout

- `index.js`: implementation
- `index.d.ts`: TypeScript declarations
- `test/`: Jest tests (`unit.js` offline, `api.js` live)
- `jest.config.js`: Jest configuration
- `CHANGELOG.md`: release notes
- `README.md`: usage documentation
- `package.json`: scripts, `engines`, and the `files` allowlist; add any new
  file that must ship in the npm package there
- `.prettierrc.json` / `.prettierignore`: formatting config
- `.github/workflows/ci.yml`, `.gitlab-ci.yml`: CI (see above)
- `license`: MIT license
