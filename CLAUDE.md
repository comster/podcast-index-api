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
- **Node >= 22** (see `engines`). Running the tests needs Node >= 22.5, for
  `--test-coverage-exclude`.
- Keep `index.d.ts` in sync with every public API change in `index.js`.
- Note user-visible changes in `CHANGELOG.md`.
- Never commit real API keys or secrets.

## Formatting

Prettier, configured by `.prettierrc.json` (4-space indent, no semicolons,
single quotes) and `.prettierignore`. Run `npm ci` once to install the pinned
Prettier, then `npm run format` before committing.

## Verification gate

Mirrors `prepublishOnly`; run it before every commit:

```sh
npm run format:check && npm test
```

Node's built-in test runner (`node --test`) runs every `.js` file under `test/`,
including subfolders, and reports coverage for the source files. To narrow a run,
pass a file or a flag: `npm test -- test/unit.js` or
`npm test -- --test-name-pattern="non-JSON"`.

- `test/unit.js` is offline and stubs `fetch`.
- `test/api.js` hits the live API and skips itself unless both
  `PODCASTINDEX_API_KEY` and `PODCASTINDEX_API_SECRET` are set, so the gate is
  green offline. It is only ever run locally, never in CI; run it with
  credentials set when a change affects requests or responses.

## CI

- `.github/workflows/ci.yml` (GitHub Actions) runs the gate with `npm ci` on
  Node 22, 24 and 26, on pushes to `master` and on pull requests. CI is offline
  only: the workflow gets no API credentials, so the live suite is skipped. Do
  not add them.
- Publishing to npm is a maintainer action.

## Layout

- `index.js`: implementation
- `index.d.ts`: TypeScript declarations
- `test/`: `node:test` tests (`unit.js` offline, `api.js` live)
- `CHANGELOG.md`: release notes
- `README.md`: usage documentation
- `package.json`: scripts, `engines`, and the `files` allowlist; add any new
  file that must ship in the npm package there
- `.prettierrc.json` / `.prettierignore`: formatting config
- `.github/workflows/ci.yml`: CI (see above)
- `license`: MIT license
