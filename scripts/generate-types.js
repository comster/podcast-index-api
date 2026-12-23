// Generates api-types.d.ts from the committed snapshot of the official API spec.
//
//   npm run types:generate   write api-types.d.ts from spec/pi_api.json
//   npm run types:update     download a newer spec first, then generate
//   npm run types:check      fail if api-types.d.ts does not match the snapshot

const fs = require('node:fs')
const path = require('node:path')

const SPEC_URL = 'https://podcastindex-org.github.io/docs-api/pi_api.json'
const SPEC_FILE = path.join(__dirname, '../spec/pi_api.json')
const TYPES_FILE = path.join(__dirname, '../api-types.d.ts')

const SCHEMA_REF = '#/components/schemas/'

// A failure that its message explains, so that no stack trace is needed
class ExpectedError extends Error {}

const header = (spec) => `/**
 * GENERATED FILE, DO NOT EDIT. Run \`npm run types:generate\` instead.
 *
 * Generated from the Podcast Index API spec, version ${spec.info.version}:
 * ${SPEC_URL}
 *
 * The spec is distributed under this license:
 *
 * MIT License
 *
 * Copyright (c) 2020 Podcastindex.org
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

`

// Call visit(node) for every object nested in value, value itself included
const walk = (value, visit) => {
    if (typeof value !== 'object' || value === null) return
    visit(value)
    for (const child of Object.values(value)) walk(child, visit)
}

// Keep only what this client can call: no static files, and none of the
// endpoints that imitate the iTunes API
const dropPaths = (spec) => {
    for (const name of Object.keys(spec.paths)) {
        if (/^\/(static\/.*|search|lookup)$/.test(name)) delete spec.paths[name]
    }
}

// Remove the components that no remaining path uses, directly or indirectly
const dropUnusedComponents = (spec) => {
    const used = new Set()
    const collect = (value) =>
        walk(value, ({ $ref }) => {
            if (typeof $ref !== 'string' || used.has($ref)) return
            used.add($ref)
            const [, , section, name] = $ref.split('/')
            collect(spec.components[section][name])
        })
    collect(spec.paths)

    for (const [section, entries] of Object.entries(spec.components)) {
        for (const name of Object.keys(entries)) {
            if (!used.has(`#/components/${section}/${name}`)) {
                delete entries[name]
            }
        }
    }
}

// The spec points the title and link of most episodes at the schemas for those of
// the feed, so they would be described as the feed's. Describe the episode's.
const describeEpisodes = (spec) => {
    const { title_episode } = spec.components.schemas
    walk(spec, ({ type, properties }) => {
        // Only episodes have an enclosure
        if (type !== 'object' || !properties?.enclosureUrl) return
        const { title, link } = properties
        if (title?.$ref === `${SCHEMA_REF}title_feed`) {
            title.description = title_episode.description
        }
        if (link?.$ref === `${SCHEMA_REF}link_feed`) {
            link.description = 'The item-level link in the feed\n'
        }
    })
}

// The spec describes a field on the shared schema that the field refers to, where
// editors don't look. Move each description to the fields that use the schema, so
// that hovering over `feed.title` shows it.
const moveDescriptions = (spec) => {
    const { schemas } = spec.components
    const moved = new Set()
    walk(spec, ({ type, properties }) => {
        if (type !== 'object' || !properties) return
        for (const property of Object.values(properties)) {
            if (!property.$ref?.startsWith(SCHEMA_REF)) continue
            const schema = schemas[property.$ref.slice(SCHEMA_REF.length)]
            if (!schema.description) continue
            property.description ??= schema.description
            moved.add(schema)
        }
    })
    for (const schema of moved) delete schema.description
}

const generate = async (specText) => {
    // Not require(): the CommonJS build needs Node 22.12
    const { default: openapiTS, astToString } =
        await import('openapi-typescript')
    const spec = JSON.parse(specText)
    dropPaths(spec)
    dropUnusedComponents(spec)
    describeEpisodes(spec)
    moveDescriptions(spec)
    return header(spec) + astToString(await openapiTS(spec))
}

const download = async () => {
    const response = await fetch(SPEC_URL, {
        signal: AbortSignal.timeout(30000),
    })
    if (!response.ok) {
        throw new ExpectedError(`${SPEC_URL} returned HTTP ${response.status}`)
    }
    return response.text()
}

const main = async (mode) => {
    if (![undefined, '--check', '--update'].includes(mode)) {
        throw new ExpectedError(`Unknown option: ${mode}`)
    }
    const specText =
        mode === '--update'
            ? await download()
            : fs.readFileSync(SPEC_FILE, 'utf8')
    const types = await generate(specText)

    if (mode === '--check') {
        if (fs.readFileSync(TYPES_FILE, 'utf8') !== types) {
            throw new ExpectedError(
                'api-types.d.ts does not match spec/pi_api.json. Run `npm run types:generate`.',
            )
        }
        return
    }
    // Only now, so that a spec that cannot be converted changes nothing
    if (mode === '--update') fs.writeFileSync(SPEC_FILE, specText)
    fs.writeFileSync(TYPES_FILE, types)
}

main(process.argv[2]).catch((err) => {
    // The whole error, because fetch only gives the reason in `cause`
    console.error(err instanceof ExpectedError ? err.message : err)
    process.exitCode = 1
})
