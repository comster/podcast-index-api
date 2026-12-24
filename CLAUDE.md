# CLAUDE.md

Guidance for coding agents (and humans) contributing to this repository.

## What this is

A lightweight, zero-dependency Node.js client for the
[Podcast Index API](https://podcastindex-org.github.io/docs-api/).

- `index.js` is the whole implementation.
- `index.d.ts` holds the hand-written TypeScript types.
- `api-types.d.ts` holds the parameter and response types, generated from the
  official API spec.
- `README.md` covers usage, including ESM interop.

## Hard rules

- **CommonJS**, not ESM: use `require` / `module.exports`.
- **Zero runtime dependencies.** `dependencies` in `package.json` stays empty;
  add dev dependencies only. Use Node built-ins (global `fetch`, `crypto`,
  `querystring`) instead of packages.
- **Node >= 22** (see `engines`). Running the tests needs Node >= 22.5, for
  `--test-coverage-exclude`.
- Keep `index.d.ts` in sync with every public API change in `index.js`.
- **Never edit `api-types.d.ts` or `spec/pi_api.json` by hand.** See
  [Generated types](#generated-types).
- Note user-visible changes in `CHANGELOG.md`.
- Never commit real API keys or secrets.
- **Never push a `v*` tag or run `npm publish`** unless the maintainer asks for that
  release. See [Releasing](#releasing).
- **Never call `add/*` or `hub/pubnotify` on the live API**, in tests or by hand.
  They write to the public index.

## Formatting

Prettier, configured by `.prettierrc.json` (4-space indent, no semicolons,
single quotes) and `.prettierignore`. Run `npm ci` once to install the pinned
Prettier, then `npm run format` before committing.

## Endpoints

Every endpoint in the spec has a named method, except the files under `/static`
and the `POST` forms of `add/*`. An offline test compares them with
`spec/pi_api.json`, so a newer spec shows what is missing. To add one:

1. Add an entry to `ENDPOINTS` in `index.js`. Option names are the API's own
   parameter names. Don't add defaults; the existing ones only keep the result
   counts of v2, make `newest` work, or send what the spec requires. Add a new
   flag to `FLAGS`. Set `siteRoot` only for an endpoint outside `/api/1.0`, which
   the spec gives `servers` of its own. Its requests are sent without the key and
   signature. Set `required` only if the API answers as if nothing matched when that
   option is missing.
2. Add the method to `PodcastIndexApi` in `index.d.ts`.
3. Add a case to `CASES` in `test/unit.js` and a line to `Endpoints` in
   `type-tests/esm.mts`.
4. Compare live responses with the spec, also for lookups that find nothing, and
   correct the types where they differ. If the endpoint only reads, add a test to
   `test/api.js`.
5. Add it to the method list in `README.md` and to `CHANGELOG.md`.

## Generated types

- `spec/pi_api.json` is an unmodified snapshot of the
  [official API spec](https://podcastindex-org.github.io/docs-api/pi_api.json).
- `scripts/generate-types.js` turns it into `api-types.d.ts`. It leaves out
  `/static/*`.
- `index.d.ts` is written by hand. It maps each method to an endpoint in
  `api-types.d.ts`, which gives its options and its response, and makes the
  top-level response fields required.
- Where the live API differs from the spec, add the correction to the
  "Corrections" block in `index.d.ts`, with an assertion in `type-tests/esm.mts`
  and, if it can be tested reliably, one in `test/api.js`.
- `type-tests/` holds sample consumers that are compiled, never executed. They
  are not in `test/`, because the test runner executes every file there.

To move to a newer spec, run `npm run types:update`. It downloads the spec and
regenerates the types. Then review the diff, drop corrections that the new spec
makes unnecessary, and run the gate and the live tests. After a change to the
generator only, run `npm run types:generate`.

`openapi-typescript` 7 needs TypeScript 5, so don't upgrade `typescript` past 5.x
on its own. Both versions are pinned, because they determine the generated file.

## Verification gate

Mirrors `prepublishOnly`; run it before every commit:

```sh
npm run format:check && npm test
```

`npm test` first runs `npm run types:check`, which fails if `api-types.d.ts` does
not match the snapshot and then compiles `type-tests/`, with and without
`exactOptionalPropertyTypes`. After that, Node's
built-in test runner (`node --test`) runs every `.js` file under `test/`,
including subfolders, and reports coverage for the source files. To narrow a run,
pass a file or a flag: `npm test -- test/unit.js` or
`npm test -- --test-name-pattern="non-JSON"`.

- `test/unit.js` is offline and stubs `fetch`.
- `test/release-notes.js` is offline and tests the script behind the release
  workflow. It also fails when `CHANGELOG.md` has no finished section for the
  version in `package.json`.
- `test/api.js` hits the live API and skips itself unless both
  `PODCASTINDEX_API_KEY` and `PODCASTINDEX_API_SECRET` are set, so the gate is
  green offline. It is only ever run locally, never in CI; run it with
  credentials set when a change affects requests or responses.

## CI

- `.github/workflows/ci.yml` (GitHub Actions) runs the gate with `npm ci` on
  Node 22, 24 and 26, on pushes to `master` and on pull requests. CI is offline
  only: the workflow gets no API credentials, so the live suite is skipped. Do
  not add them.
- `.github/workflows/release.yml` publishes a version when its tag is pushed. See
  [Releasing](#releasing). It gets no API credentials and no npm token either.

## Releasing

Pushing a `v*` tag to GitHub is the release, and only the maintainer decides on it.
Merging never publishes.

1. **Prepare the version in a pull request.** Run
   `npm version <version> --no-git-tag-version`, which updates `package.json` and
   `package-lock.json`. In `CHANGELOG.md`, change the heading to `## [<version>]`,
   without "(unreleased)", and add its link at the end of the file. To see the
   release notes, run `node scripts/release-notes.js v<version>`.
2. **Run the live suite** on the merged commit, on your own machine and with
   credentials set: `npm test -- test/api.js`. No workflow runs it.
3. **Tag that commit and push the tag to `comster/podcast-index-api` on GitHub:**
   `git tag v<version> <commit>`, then `git push <remote> v<version>`.
4. **Check the run** of the release workflow, and then the version on npm and the
   release on GitHub.

The workflow has three jobs:

- `test` checks that the tagged commit is on `master`, that the tag matches
  `package.json` and that `CHANGELOG.md` has a section for the version. Then it runs
  the offline gate. It is the only job that runs dev dependencies, and it has no
  permission to publish.
- `publish` runs `npm publish --ignore-scripts`. Don't install or run dev
  dependencies in this job: they could use its permission to publish.
- `github-release` creates the GitHub release from the changelog section. It fails if
  there is a draft release for the tag, so publish or delete the draft first.

`npm publish` runs without `--tag`, so every version becomes `latest`. npm refuses
that for a prerelease such as `3.1.0-rc.1`, and for a version below the highest one on
npm, such as `3.0.1` after `3.1.0`. The `test` job rejects both.

If a job fails for a temporary reason, re-run the failed jobs. A version that is
already on npm is skipped if it was published from the same commit, and so is a
GitHub release that is already public. A version on npm can't be replaced, so to
correct one, release the next version instead of moving the tag.

### Trusted publisher on npm

The workflow signs in to npm with
[trusted publishing](https://docs.npmjs.com/trusted-publishers), so there is no
token to store. It needs npm 11.5.1 and Node 22.14 or later. The maintainer sets it
up once on npmjs.com, in the package's settings under "Trusted publishing", with
GitHub Actions as the publisher:

| Field                | Value               |
| -------------------- | ------------------- |
| Organization or user | `comster`           |
| Repository           | `podcast-index-api` |
| Workflow filename    | `release.yml`       |
| Environment name     | (leave empty)       |
| Allowed actions      | `npm publish`       |

- **Do this shortly before pushing the tag.** The entry expires if nothing is
  published with it within 2 days. If that happens, delete it and add it again.
- **Select `npm publish` yourself.** By default, an entry only allows
  `npm stage publish`, and the workflow would fail.
- npm doesn't check the values when you save them, and they are case-sensitive. With
  a wrong one, `npm publish` fails with `ENEEDAUTH`.
- After the first release that works, you can turn off tokens for the package:
  "Require two-factor authentication and disallow tokens" under "Publishing access".

## Layout

- `index.js`: implementation
- `index.d.ts`: TypeScript declarations, written by hand
- `api-types.d.ts`: parameter and response types, generated
- `spec/`: snapshot of the official API spec
- `scripts/`: the type generator, and the release check that also extracts the
  release notes
- `type-tests/`: sample consumers that check the types
- `test/`: `node:test` tests (`unit.js` and `release-notes.js` offline, `api.js`
  live)
- `CHANGELOG.md`: release notes
- `README.md`: usage documentation
- `package.json`: scripts, `engines`, and the `files` allowlist; add any new
  file that must ship in the npm package there
- `.prettierrc.json` / `.prettierignore`: formatting config
- `.gitattributes`: keeps LF line endings on Windows, which the gate needs
- `.github/workflows/`: CI (`ci.yml`) and releases (`release.yml`), see above
- `license`: MIT license
