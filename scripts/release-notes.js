// Checks that a tag can be released, and prints the notes for its GitHub release:
// the section of that version in CHANGELOG.md. Used by the release workflow.
//
//   node scripts/release-notes.js v3.0.0

const fs = require('node:fs')
const path = require('node:path')

// GitHub shows every line break in release notes, so join the lines that the
// changelog wraps. Code blocks stay as they are.
const joinWrappedLines = (text) => {
    const joined = []
    let inCode = false
    // Whether the next line can be the rest of the last one
    let isOpen = false
    for (const line of text.split('\n')) {
        const isFence = /^\s*(```|~~~)/.test(line)
        const isHeading = /^#{1,6}\s/.test(line)
        // A list item, quote or table row
        const startsBlock = /^\s*([-*+]\s|\d+[.)]\s|>|\|)/.test(line)
        const isText = !inCode && !isFence && !isHeading && line.trim() !== ''

        if (isText && isOpen && !startsBlock) {
            joined[joined.length - 1] += ` ${line.trim()}`
        } else {
            joined.push(line)
        }
        isOpen = isText
        if (isFence) inCode = !inCode
    }
    return joined.join('\n')
}

const releaseNotes = (tag, version, changelog) => {
    if (tag !== `v${version}`) {
        throw new Error(
            `The tag ${tag} does not match version ${version} in package.json.`,
        )
    }
    // npm would make a prerelease the `latest` version, which everyone installs
    if (!/^\d+\.\d+\.\d+$/.test(version)) {
        throw new Error(`${version} is a prerelease, which can't be released.`)
    }

    const heading = `## [${version}]`
    const lines = changelog.split('\n')
    const start = lines.indexOf(heading)
    if (start === -1) {
        throw new Error(`CHANGELOG.md has no heading "${heading}".`)
    }
    const section = lines.slice(start + 1)
    // Up to the next version, or the link definitions at the end of the file
    const end = section.findIndex((line) => /^(## |\[[^\]]+\]: )/.test(line))
    const notes = section.slice(0, end === -1 ? undefined : end).join('\n')
    if (!notes.trim()) {
        throw new Error(`The section "${heading}" in CHANGELOG.md is empty.`)
    }
    return joinWrappedLines(notes.trim())
}

module.exports = { releaseNotes }

if (require.main === module) {
    const read = (file) =>
        fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
    try {
        const { version } = JSON.parse(read('package.json'))
        console.log(
            releaseNotes(process.argv[2], version, read('CHANGELOG.md')),
        )
    } catch (err) {
        console.error(err.message)
        process.exitCode = 1
    }
}
