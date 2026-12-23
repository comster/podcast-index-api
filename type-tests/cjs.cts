// Compiled by `npm run types:check`, never executed. Imports the package by its
// own name, so it sees the types the way a CommonJS consumer does.

import podcastIndexApi = require('podcast-index-api')

const api = podcastIndexApi({ key: 'k', secret: 's', userAgent: 'u' })

async function main(): Promise<podcastIndexApi.Podcast[]> {
    try {
        const { feed } = await api.podcastsByFeedId({ id: 75075 })
        return Array.isArray(feed) ? [] : [feed]
    } catch (err) {
        if (err instanceof podcastIndexApi.PodcastIndexError) {
            const code: number | undefined = err.code
        }
        throw err
    }
}

const names = async (): Promise<(string | undefined)[]> => {
    const { feeds } = await api.categoriesList()
    return feeds.map((category: podcastIndexApi.Category) => category.name)
}
