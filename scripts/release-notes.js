// Checks that a tag can be released, and prints the notes for its GitHub release:
// the section of that version in CHANGELOG.md. Used by the release workflow.
//
//   node scripts/release-notes.js v3.0.0

const fs = require('node:fs')
const path = require('node:path')
const prettier = require('prettier')

const NEXT_VERSION = /^## (\[|\d)/
const LINK_DEFINITION = /^\[([^\]]+)\]: \S+( ".*")?$/

// Mask the lines of fenced code blocks, because what looks like a heading or a
// link definition in there isn't one. The other lines keep their index.
const maskCode = (lines) => {
    let fence = ''
    return lines.map((line) => {
        const [, marker = '', rest] =
            /^\s*(`{3,}|~{3,})([^`]*)$/.exec(line) ?? []
        if (!fence) {
            fence = marker
            return marker ? '(code)' : line
        }
        // Only the same character, at least as many times, closes the block
        if (marker.startsWith(fence) && !rest.trim()) fence = ''
        return '(code)'
    })
}

// GitHub shows every line break in release notes, so join the lines that the
// changelog wraps. Code blocks stay as they are.
const joinWrappedLines = async (markdown) => {
    const joined = await prettier.format(markdown, {
        parser: 'markdown',
        proseWrap: 'never',
        tabWidth: 4,
        embeddedLanguageFormatting: 'off',
    })
    // Prettier also joins the first line of an alert, which GitHub needs separate
    return joined.replace(/^( *> )(\[!\w+\]) /gm, '$1$2\n$1').trimEnd()
}

const releaseNotes = async (tag, version, changelog) => {
    if (tag !== `v${version}`) {
        throw new Error(
            `The tag ${tag} does not match version ${version} in package.json.`,
        )
    }
    // The workflow runs `npm publish` without `--tag`, which npm requires for a
    // prerelease
    if (!/^\d+\.\d+\.\d+$/.test(version)) {
        throw new Error(`${version} is a prerelease, which can't be released.`)
    }

    const heading = `## [${version}]`
    const lines = changelog.split('\n')
    const masked = maskCode(lines)
    const start = masked.indexOf(heading)
    if (start === -1) {
        throw new Error(`CHANGELOG.md has no heading "${heading}".`)
    }
    const next = masked.findIndex(
        (line, index) => index > start && NEXT_VERSION.test(line),
    )
    let end = next === -1 ? lines.length : next
    // Leave out the link definitions at the end of the file
    while (!masked[end - 1].trim() || LINK_DEFINITION.test(masked[end - 1])) {
        end--
    }
    const notes = lines.slice(start + 1, end).join('\n')
    if (!notes.trim()) {
        throw new Error(`The section "${heading}" in CHANGELOG.md is empty.`)
    }

    // Add the ones that the section uses, or its links would show up as text
    const searchable = notes.replace(/\s+/g, ' ').toLowerCase()
    const definitions = [
        ...masked.slice(0, start),
        ...masked.slice(end),
    ].filter((line) => {
        const label = LINK_DEFINITION.exec(line)?.[1].toLowerCase()
        return label && searchable.includes(`[${label}]`)
    })
    return joinWrappedLines(`${notes}\n\n${definitions.join('\n')}`)
}

module.exports = { releaseNotes }

if (require.main === module) {
    const read = (file) =>
        fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
    const { version } = JSON.parse(read('package.json'))
    releaseNotes(process.argv[2], version, read('CHANGELOG.md')).then(
        (notes) => console.log(notes),
        (err) => {
            console.error(err.message)
            process.exitCode = 1
        },
    )
}
