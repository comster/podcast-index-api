// Offline tests for scripts/release-notes.js, which the release workflow uses to
// check the tag and to get the notes for the GitHub release.

const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const { execFileSync, spawnSync } = require('node:child_process')
const path = require('node:path')
const { releaseNotes } = require('../scripts/release-notes.js')
const { version } = require('../package.json')

const SCRIPT = path.join(__dirname, '../scripts/release-notes.js')

const CHANGELOG = `# Changelog

## 1.2.0 (unreleased)

- Not finished.

## [1.1.0]

First line
and second line.

### Added

- An item that is
  wrapped **twice**
  here.
    - A nested item
      that is wrapped.
- Another item.

1. A numbered
   item.
2. The next one.

\`\`\`js
const a = 1
const b = 2
\`\`\`

After the code.

## [1.0.1]

## [1.0.0]

- The first version.

[1.1.0]: https://example.com/v1.1.0
[1.0.0]: https://example.com/v1.0.0
`

describe('release notes', () => {
    it('returns the section of the version, with wrapped lines joined', async () => {
        assert.equal(
            await releaseNotes('v1.1.0', '1.1.0', CHANGELOG),
            `First line and second line.

### Added

- An item that is wrapped **twice** here.
    - A nested item that is wrapped.
- Another item.

1. A numbered item.
2. The next one.

\`\`\`js
const a = 1
const b = 2
\`\`\`

After the code.`,
        )
    })

    it('leaves out the link definitions after the last section', async () => {
        assert.equal(
            await releaseNotes('v1.0.0', '1.0.0', CHANGELOG),
            '- The first version.',
        )
    })

    it('ends the section only at the next version', async () => {
        const notes = `- See:

    \`\`\`md
    ## [1.0.0]

    [1.0.0]: https://example.com
    \`\`\`

~~~md
## [1.0.0]
~~~

## Upgrading

[guide]: https://example.com/guide

- Read the [guide].`
        const changelog = `## [1.1.0]\n\n${notes}\n\n## 1.0.0\n\n- Old.\n`
        assert.equal(
            await releaseNotes('v1.1.0', '1.1.0', changelog),
            // Prettier writes every fence with backticks
            notes.replaceAll('~~~', '```'),
        )
    })

    it('leaves code blocks as they are', async () => {
        const notes = `    const indented = 1
    const block = 2

\`\`\`\`md
\`\`\`js
const a = 1;
const  b = "2"
\`\`\`
## [1.0.0]
two
lines
\`\`\`\``
        const changelog = `## [1.1.0]\n\n${notes}\n\n## [1.0.0]\n\n- Old.\n`
        assert.equal(await releaseNotes('v1.1.0', '1.1.0', changelog), notes)
    })

    it('joins numbers and quotes that are not a new block', async () => {
        const changelog = `## [1.1.0]

- The limit is
  10. Then more
  text here

> A quote over
> two lines

> [!NOTE]
> An alert that
> is wrapped
`
        assert.equal(
            await releaseNotes('v1.1.0', '1.1.0', changelog),
            `- The limit is 10. Then more text here

> A quote over two lines

> [!NOTE]
> An alert that is wrapped`,
        )
    })

    it('adds the link definitions that the section uses', async () => {
        const changelog = `## [1.1.0]

- Reverts a change from [1.0.0]. See [the
  docs][User guide].

## [1.0.0]

- Old.

[1.1.0]: https://example.com/v1.1.0
[1.0.0]: https://example.com/v1.0.0
[user guide]: https://example.com/guide "Guide"
`
        assert.equal(
            await releaseNotes('v1.1.0', '1.1.0', changelog),
            `- Reverts a change from [1.0.0]. See [the docs][User guide].

[1.0.0]: https://example.com/v1.0.0
[user guide]: https://example.com/guide "Guide"`,
        )
    })

    it('rejects a tag that does not match package.json', async () => {
        for (const tag of [
            'v1.0.0',
            '1.1.0',
            'v1.1.0-rc.1',
            'v1.1',
            '',
            undefined,
        ]) {
            await assert.rejects(
                () => releaseNotes(tag, '1.1.0', CHANGELOG),
                /does not match version 1\.1\.0 in package\.json/,
            )
        }
    })

    it('rejects a prerelease', async () => {
        const changelog = '## [1.1.0-rc.1]\n\n- A trial.\n'
        await assert.rejects(
            () => releaseNotes('v1.1.0-rc.1', '1.1.0-rc.1', changelog),
            /1\.1\.0-rc\.1 is a prerelease/,
        )
    })

    it('rejects a version without a finished section', async () => {
        // Missing, and still marked as unreleased
        for (const missing of ['1.3.0', '1.2.0']) {
            await assert.rejects(
                () => releaseNotes(`v${missing}`, missing, CHANGELOG),
                /CHANGELOG\.md has no heading/,
            )
        }
        await assert.rejects(
            () => releaseNotes('v1.0.1', '1.0.1', CHANGELOG),
            /in CHANGELOG\.md is empty/,
        )
    })

    it('finds the notes for the version in package.json', () => {
        const notes = execFileSync(process.execPath, [SCRIPT, `v${version}`], {
            encoding: 'utf8',
        })
        assert.ok(notes.trim())
        assert.doesNotMatch(notes, /^## /m)
    })

    it('exits with an error for another tag', () => {
        const { status, stdout, stderr } = spawnSync(
            process.execPath,
            [SCRIPT, 'v0.0.0'],
            { encoding: 'utf8' },
        )
        assert.equal(status, 1)
        assert.equal(stdout, '')
        assert.match(stderr, /^The tag v0\.0\.0 does not match version/)
    })
})
