const { test } = require('node:test')
const assert = require('node:assert/strict')
const lib = require('../index.js')
const USER_AGENT = 'podcast-index-api/test'

// These tests hit the live Podcast Index API, so they only run when real
// credentials are present. Without them every test below is skipped (offline
// behavior is covered by test/unit.js), keeping the suite green in CI.
const hasCreds = !!(
    process.env.PODCASTINDEX_API_KEY && process.env.PODCASTINDEX_API_SECRET
)
const live = {
    skip: hasCreds
        ? false
        : 'set PODCASTINDEX_API_KEY and PODCASTINDEX_API_SECRET to run',
    timeout: 10000,
}
// podcasts/bytag often takes 6 to 8 seconds, even for a few rows
const liveSlow = { ...live, timeout: 30000 }
const api = hasCreds
    ? lib({
          key: process.env.PODCASTINDEX_API_KEY,
          secret: process.env.PODCASTINDEX_API_SECRET,
          userAgent: USER_AGENT,
      })
    : null

const SEARCH_TERM = 'The Joe Rogan Experience'
const SEARCH_PERSON = 'Joe Rogan'
const FEED_ID = 550168
const FEED_ID_VALUE = 920666
const FEED_ITUNES_ID = 360084272
const FEED_TITLE = 'The Joe Rogan Experience'
const FEED_URL = 'http://joeroganexp.joerogan.libsynpro.com/rss'
const FEED_URL_NOT_FOUND = 'http://example.com/not-a-feed'
const FEED_URL_VALUE = 'https://mp3s.nashownotes.com/pc20rss.xml'
const EPISODE_ID = 16795090
const RECENT_FEEDS_COUNT = 3
const RECENT_EPISODES_COUNT = 3
const RECENT_EPISODES_EXCLUDE = 'news'
const FEED_GUID = '9d783600-a77f-5c77-9042-0d9f3280465e'
const FEED_ID_NOT_FOUND = 999999999
const FEED_ITUNES_ID_NOT_FOUND = 9999999999
const FEED_GUID_NOT_FOUND = '3f1c2b7e-0d4a-5c11-8a77-c0ffee123456'
const EPISODE_ID_NOT_FOUND = 999999999999
// An episode with a value block, and its podcast, which is FEED_ID_VALUE
const FEED_GUID_VALUE = '917393e3-1b1e-5cef-ace4-edaa54e1f810'
const EPISODE_GUID_VALUE = 'PC20143'
const EPISODE_GUID_NOT_FOUND = 'no-such-episode'

test('Custom', live, async () => {
    const results = await api.custom('search/byterm', {
        q: SEARCH_TERM,
    })
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.query, SEARCH_TERM)
    assert.ok('feeds' in results)
})

test('Search by term (async)', live, async () => {
    const results = await api.searchByTerm({ q: SEARCH_TERM })
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.query, SEARCH_TERM)
    assert.ok('feeds' in results)
    // assert.equal(results.feeds[0].id, FEED_ID)
    // assert.equal(results.feeds[0].title, FEED_TITLE)
})

test('Search by term (promise)', live, async () => {
    return api.searchByTerm({ q: SEARCH_TERM }).then((results) => {
        assert.equal(results.status, 'true')
        assert.ok(results.feeds.length > 0)
        assert.equal(results.query, SEARCH_TERM)
        assert.ok('feeds' in results)
        // assert.equal(results.feeds[0].id, FEED_ID)
        // assert.equal(results.feeds[0].title, FEED_TITLE)
    })
})

test('Search by term (value)', live, async () => {
    const searchTerm = 'no agenda'
    const results = await api.searchByTerm({
        q: searchTerm,
        val: 'lightning',
    })
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.query, searchTerm)
    assert.ok('feeds' in results)
    // assert.equal(results.feeds[0].id, FEED_ID)
    // assert.equal(results.feeds[0].title, FEED_TITLE)
})

test('Search with an empty value type', live, async () => {
    const ids = ({ feeds }) => feeds.map(({ id }) => id)
    assert.deepEqual(
        ids(await api.searchByTerm({ q: 'batman', val: '' })),
        ids(await api.searchByTerm({ q: 'batman' })),
    )
})

test('Search by title', live, async () => {
    const results = await api.searchByTitle({ q: FEED_TITLE })
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.query, FEED_TITLE)
    assert.ok('feeds' in results)
    assert.equal(results.feeds[0].id, FEED_ID)
    assert.equal(results.feeds[0].title, FEED_TITLE)
})

test('Search episodes by person', live, async () => {
    const results = await api.searchEpisodesByPerson({ q: SEARCH_PERSON })
    assert.equal(results.status, 'true')
    assert.ok(results.items.length > 0)
    assert.equal(results.query, SEARCH_PERSON)
    assert.ok('items' in results)
})

// add/* and hub/pubnotify write to the public index, so they are never called here

test('Search music by term', live, async () => {
    const results = await api.searchMusicByTerm({ q: 'love', max: 3 })
    assert.equal(results.status, 'true')
    assert.equal(results.query, 'love')
    assert.equal(results.feeds.length, 3)
    for (const feed of results.feeds) assert.equal(feed.medium, 'music')
})

test('iTunes search', live, async () => {
    const { resultCount, results } = await api.itunesSearch({ term: 'batman' })
    assert.ok(results.length > 0)
    assert.equal(resultCount, results.length)
    for (const result of results) {
        assert.equal(result.kind, 'podcast')
        assert.equal(typeof result.collectionId, 'number')
        assert.equal(typeof result.feedUrl, 'string')
    }
})

test('iTunes lookup', live, async () => {
    // the prefix is allowed, although the spec says that the ID is a number
    for (const id of [FEED_ITUNES_ID, `id${FEED_ITUNES_ID}`]) {
        const { resultCount, results } = await api.itunesLookup({ id })
        assert.equal(resultCount, 1)
        assert.equal(results.length, 1)
        assert.equal(results[0].collectionId, FEED_ITUNES_ID)
        assert.equal(results[0].collectionName, FEED_TITLE)
    }
})

test('iTunes lookup not found', live, async () => {
    assert.deepEqual(await api.itunesLookup({ id: FEED_ITUNES_ID_NOT_FOUND }), {
        resultCount: 0,
        results: [],
    })
})

test('Search limited to podcasts with an iTunes ID', live, async () => {
    const query = { q: 'batman', max: 60 }
    const withoutItunesId = ({ feeds }) =>
        feeds.filter(({ itunesId }) => !itunesId).length
    assert.ok(withoutItunesId(await api.searchByTerm(query)) > 0)
    const limited = await api.searchByTerm({ ...query, aponly: true })
    assert.ok(limited.feeds.length > 0)
    assert.equal(withoutItunesId(limited), 0)
})

test('Full text', live, async () => {
    const query = { id: EPISODE_ID }
    const { episode: short } = await api.episodesById(query)
    const { episode: full } = await api.episodesById({
        ...query,
        fulltext: true,
    })
    assert.ok(full.description.length > short.description.length)
})

test('Episodes By Feed Id', live, async () => {
    const results = await api.episodesByFeedId({ id: FEED_ID })
    // console.log(results)
    assert.ok(results.items.length > 0)
    assert.equal(results.query, FEED_ID.toString())
    // assert.equal(results.items[0].feedId, FEED_ID.toString()) // TODO is it feedid or feedId?
})

test('Newest episode of several feeds', live, async () => {
    const ids = [FEED_ID, FEED_ID_VALUE].map(String)
    const results = await api.episodesByFeedId({
        id: ids.join(','),
        newest: true,
    })
    // Only one of them with the `max` of 10 that is sent without `newest`
    assert.deepEqual(
        results.items.map(({ feedId }) => String(feedId)).sort(),
        [...ids].sort(),
    )
    // an array only when there are several IDs
    assert.deepEqual(results.query, ids)
})

test('Episodes By Feed URL', live, async () => {
    const results = await api.episodesByFeedUrl({ url: FEED_URL })
    assert.ok(results.items.length > 0)
    assert.equal(results.query, FEED_URL)
    assert.equal(results.items[0].feedId, FEED_ID)
})

test('Episodes By Feed iTunes ID', live, async () => {
    const results = await api.episodesByItunesId({ id: FEED_ITUNES_ID })
    assert.ok(results.items.length > 0)
    // iTunes-ID lookups echo the query id back as a number (feed-ID lookups return a string)
    assert.equal(results.query, FEED_ITUNES_ID)
    assert.equal(results.items[0].feedId, FEED_ID)
})

test('Episodes By ID', live, async () => {
    const results = await api.episodesById({ id: EPISODE_ID })
    // the top-level id is a string, although the spec says it is a number
    assert.equal(results.id, EPISODE_ID.toString())
    assert.equal(results.episode.id, EPISODE_ID)
})

test('Episodes By Podcast GUID', live, async () => {
    const results = await api.episodesByPodcastGUID({ guid: FEED_GUID, max: 3 })
    assert.equal(results.items.length, 3)
    assert.equal(results.count, 3)
    // the feed ID as a number, although the spec says it is an object
    assert.equal(results.query, FEED_ID)
    assert.equal(results.items[0].feedId, FEED_ID)
})

test('Episodes By GUID', live, async () => {
    const guid = EPISODE_GUID_VALUE
    const byFeedId = await api.episodesByGUID({ guid, feedid: FEED_ID_VALUE })
    assert.equal(byFeedId.episode.guid, guid)
    assert.equal(byFeedId.id, FEED_ID_VALUE.toString())
    assert.equal(byFeedId.url, null)
    assert.equal(byFeedId.podcastGuid, null)

    const byPodcastGuid = await api.episodesByGUID({
        guid,
        podcastguid: FEED_GUID_VALUE,
    })
    assert.equal(byPodcastGuid.episode.id, byFeedId.episode.id)
    // a number, unless it was passed to the request
    assert.equal(byPodcastGuid.id, FEED_ID_VALUE)
    assert.equal(byPodcastGuid.podcastGuid, FEED_GUID_VALUE)

    const byFeedUrl = await api.episodesByGUID({
        guid,
        feedurl: FEED_URL_VALUE,
    })
    assert.equal(byFeedUrl.episode.id, byFeedId.episode.id)
    assert.equal(byFeedUrl.url, FEED_URL_VALUE)

    // The podcast is required, although the spec marks no parameter for it so
    await assert.rejects(api.episodesByGUID({ guid }), {
        name: 'PodcastIndexError',
        code: 400,
    })
})

test('Episodes live', live, async () => {
    const results = await api.episodesLive({ max: 2 })
    assert.equal(results.status, 'true')
    assert.equal(results.max, '2')
    assert.equal(results.items.length, results.count)
    assert.ok(results.count <= 2)
    // a string without `max` too
    assert.equal(typeof (await api.episodesLive()).max, 'string')
})

// Lookups by ID that find nothing succeed, with an empty array for the object
test('Lookups by ID not found', live, async () => {
    const byId = await api.podcastsByFeedId({ id: FEED_ID_NOT_FOUND })
    assert.equal(byId.status, 'true')
    assert.deepEqual(byId.feed, [])

    const byItunesId = await api.podcastsByFeedItunesId({
        id: FEED_ITUNES_ID_NOT_FOUND,
    })
    assert.deepEqual(byItunesId.feed, [])

    const byGuid = await api.podcastsByGUID({ guid: FEED_GUID_NOT_FOUND })
    assert.deepEqual(byGuid.feed, [])
    assert.ok(!('id' in byGuid.query))

    const episode = await api.episodesById({ id: EPISODE_ID_NOT_FOUND })
    assert.deepEqual(episode.episode, [])

    const episodeByGuid = await api.episodesByGUID({
        guid: EPISODE_GUID_NOT_FOUND,
        podcastguid: FEED_GUID_VALUE,
    })
    assert.deepEqual(episodeByGuid.episode, [])
    assert.ok(!('podcastGuid' in episodeByGuid))

    // These two return an empty `feed` instead of their result
    const guid = FEED_GUID_NOT_FOUND
    const episodes = await api.episodesByPodcastGUID({ guid })
    assert.deepEqual(episodes.feed, [])
    assert.deepEqual(episodes.query, { guid })
    assert.ok(!('items' in episodes) && !('count' in episodes))
    const value = await api.valueByPodcastGUID({ guid })
    assert.deepEqual(value.feed, [])
    assert.deepEqual(value.query, { guid })
    assert.ok(!('value' in value))
})

test('Episodes random', live, async () => {
    const results = await api.episodesRandom({ max: 2 })
    // the API echoes max as a string when it is sent
    assert.equal(results.max, '2')
    assert.equal(results.count, 2)
    assert.equal(results.episodes.length, 2)
})

test('Podcasts By Feed URL', live, async () => {
    const results = await api.podcastsByFeedUrl({ url: FEED_URL })
    assert.equal(results.query.url, FEED_URL)
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts By Feed URL not found', live, async () => {
    await assert.rejects(api.podcastsByFeedUrl({ url: FEED_URL_NOT_FOUND }), {
        name: 'PodcastIndexError',
        code: 400,
    })
})

test('Podcasts By Feed ID', live, async () => {
    const results = await api.podcastsByFeedId({ id: FEED_ID })
    assert.equal(results.query.id, FEED_ID.toString())
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts By Feed iTunes ID', live, async () => {
    const results = await api.podcastsByFeedItunesId({ id: FEED_ITUNES_ID })
    // iTunes-ID lookups echo the query id back as a number (feed-ID lookups return a string)
    assert.equal(results.query.id, FEED_ITUNES_ID)
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts By GUID', live, async () => {
    const results = await api.podcastsByGUID({ guid: FEED_GUID })
    assert.equal(results.query.id, FEED_GUID)
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts batch by GUID', live, async () => {
    const all = await api.podcastsBatchByGUID({
        guids: [FEED_GUID, FEED_GUID_VALUE],
    })
    assert.equal(all.allFound, true)
    assert.equal(all.found, 2)
    assert.deepEqual(
        all.feeds.map(({ id }) => id).sort((a, b) => a - b),
        [FEED_ID, FEED_ID_VALUE],
    )

    const some = await api.podcastsBatchByGUID({
        guids: [FEED_GUID, FEED_GUID_NOT_FOUND],
    })
    assert.equal(some.allFound, false)
    assert.equal(some.feeds.length, 1)

    // HTTP 200, with the failure only in the body
    await assert.rejects(
        api.podcastsBatchByGUID({ guids: [FEED_GUID_NOT_FOUND] }),
        { name: 'PodcastIndexError', code: 200 },
    )
})

test('Podcasts by medium', live, async () => {
    const results = await api.podcastsByMedium({ medium: 'film' })
    assert.equal(results.status, 'true')
    assert.equal(results.medium, 'film')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.count, results.feeds.length)
    for (const feed of results.feeds) assert.equal(feed.medium, 'film')
})

test('Podcasts By tag', liveSlow, async () => {
    const results = await api.podcastsByTag()
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 1)
    assert.ok(results.count > 1)
    assert.equal(typeof results.total, 'number')
    assert.equal(typeof results.feeds[0].value, 'object')
})

test('Podcasts By tag (value time split)', liveSlow, async () => {
    const results = await api.podcastsByTag({
        'podcast-valueTimeSplit': true,
        max: 3,
    })
    assert.equal(results.feeds.length, 3)
    // unlike with podcast-value, the value is JSON in a string
    assert.ok('destinations' in JSON.parse(results.feeds[0].value))
    assert.ok(!('total' in results))
})

test('Podcasts By tag (both tags)', liveSlow, async () => {
    // Like podcast-value alone, although the spec says that the first one counts
    const results = await api.podcastsByTag({
        'podcast-valueTimeSplit': true,
        'podcast-value': true,
        max: 3,
    })
    assert.equal(typeof results.total, 'number')
    assert.equal(typeof results.feeds[0].value, 'object')
})

test('Podcasts trending', live, async () => {
    const results = await api.podcastsTrending()
    assert.equal(results.status, 'true')
    assert.equal(results.feeds.length, 10)
    assert.equal(results.count, 10)
})

test('Podcasts dead', live, async () => {
    const results = await api.podcastsDead()
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 1)
    assert.ok(results.count > 1)
})

test('Recent Feeds', live, async () => {
    const results = await api.recentFeeds({
        max: RECENT_FEEDS_COUNT,
        cat: 'news',
    })
    // console.log(results)
    // assert.equal(results.count, RECENT_FEEDS_COUNT)
    // assert.equal(results.max, RECENT_FEEDS_COUNT.toString())
    assert.equal(results.feeds.length, RECENT_FEEDS_COUNT)
})

test('Recent Feeds in language', live, async () => {
    const results = await api.recentFeeds({
        max: RECENT_FEEDS_COUNT,
        lang: 'ja',
    })
    // console.log(results)
    // assert.equal(results.count, RECENT_FEEDS_COUNT)
    // assert.equal(results.max, RECENT_FEEDS_COUNT.toString())
    assert.equal(results.feeds.length, RECENT_FEEDS_COUNT)
    assert.equal(results.feeds[0].language, 'ja')
})

test('Recent Episodes', live, async () => {
    const results = await api.recentEpisodes({ max: RECENT_FEEDS_COUNT })
    assert.equal(results.count, RECENT_FEEDS_COUNT)
    assert.equal(results.max, RECENT_FEEDS_COUNT.toString())
    assert.equal(results.items.length, RECENT_FEEDS_COUNT)
})

test('Recent Episodes', live, async () => {
    const results = await api.recentEpisodes({
        max: RECENT_EPISODES_COUNT,
        excludeString: RECENT_EPISODES_EXCLUDE,
    })
    assert.equal(results.count, RECENT_EPISODES_COUNT)
    assert.equal(results.max, RECENT_EPISODES_COUNT.toString())
    assert.equal(results.items.length, RECENT_EPISODES_COUNT)
    for (const { title } of results.items) {
        assert.ok(!(title ?? '').includes(RECENT_EPISODES_EXCLUDE))
    }
})

test('Recent New Feeds', live, async () => {
    const results = await api.recentNewFeeds()
    // recent/newfeeds returns status as a boolean, unlike other endpoints
    assert.equal(results.status, true)
})

test('Recent New Value Feeds', live, async () => {
    const results = await api.recentNewValueFeeds({ max: 3 })
    assert.equal(results.status, 'true')
    assert.equal(results.feeds.length, 3)
})

test('Recent data', live, async () => {
    const results = await api.recentData({ max: 5 })
    assert.equal(results.status, 'true')
    assert.equal(results.itemCount, results.data.items.length)
    assert.equal(results.feedCount, results.data.feeds.length)
    assert.ok(results.itemCount > 0)
    assert.equal(typeof results.nextSince, 'number')
})

test('Echoed since and max', live, async () => {
    const since = Math.floor(Date.now() / 1000) - 24 * 60 * 60
    const trending = await api.podcastsTrending({ max: 3, since })
    assert.equal(trending.since, since.toString())
    // unlike the other lists, these two echo max as a number
    assert.equal(trending.max, 3)
    assert.equal((await api.recentNewFeeds({ max: 3 })).max, 3)

    const recent = await api.recentFeeds({ max: 3, since })
    assert.equal(recent.since, since.toString())
    assert.equal(recent.max, '3')

    const defaults = await api.recentFeeds({ max: null })
    assert.equal(defaults.since, null)
    assert.equal(defaults.max, null)
    assert.equal((await api.episodesRandom()).max, '1')
    assert.equal((await api.recentEpisodes()).max, '10')

    // The client has no defaults for these two
    const valueFeeds = await api.recentNewValueFeeds({ max: 3, since })
    assert.equal(valueFeeds.since, since.toString())
    assert.equal(valueFeeds.max, '3')
    const valueDefaults = await api.recentNewValueFeeds()
    assert.equal(typeof valueDefaults.since, 'number')
    assert.equal(valueDefaults.max, null)
    const data = await api.recentData({ max: 3, since })
    assert.equal(data.since, since.toString())
    assert.equal(data.max, '3')
    const dataDefaults = await api.recentData()
    assert.equal(typeof dataDefaults.since, 'number')
    assert.equal(typeof dataDefaults.max, 'number')
})

test('Recent soundbites', live, async () => {
    const results = await api.recentSoundbites({ max: 20 })
    assert.equal(results.status, 'true')
    assert.ok(results.items.length > 1)
    assert.ok(results.count > 1)
})

test('Value By Feed URL', live, async () => {
    const results = await api.valueByFeedUrl({ url: FEED_URL_VALUE })
    assert.equal(results.query.url, FEED_URL_VALUE)
    assert.ok('value' in results)
})

test('Value By Feed ID', live, async () => {
    const results = await api.valueByFeedId({ id: FEED_ID_VALUE })
    assert.equal(results.query.id, FEED_ID_VALUE.toString())
    assert.ok('value' in results)
})

test('Value By Podcast GUID', live, async () => {
    const results = await api.valueByPodcastGUID({ guid: FEED_GUID_VALUE })
    assert.deepEqual(results.query, { id: FEED_ID_VALUE })
    assert.ok(results.value.destinations.length > 0)
    assert.ok(!('feed' in results))
})

test('Value By Episode GUID', live, async () => {
    const query = {
        podcastguid: FEED_GUID_VALUE,
        episodeguid: EPISODE_GUID_VALUE,
    }
    const results = await api.valueByEpisodeGUID(query)
    assert.deepEqual(results.query, query)
    assert.ok(results.value.destinations.length > 0)
})

test('Value batch By Episode GUID', live, async () => {
    const episodes = {
        [FEED_GUID_VALUE]: [EPISODE_GUID_VALUE, EPISODE_GUID_NOT_FOUND],
    }
    const results = await api.valueBatchByEpisodeGUID({ episodes })
    assert.deepEqual(results.query, { guids: episodes })
    assert.equal(results.allFound, false)
    assert.equal(results.found, 1)
    // the spec has other names for these fields
    const [found] = results.value
    assert.equal(found.podcastGuid, FEED_GUID_VALUE)
    assert.equal(found.guid, EPISODE_GUID_VALUE)
    assert.ok(found.value.destinations.length > 0)
})

test('Value not found', live, async () => {
    // Also for a feed that exists but has no value block
    const noValueBlock = {
        name: 'PodcastIndexError',
        code: 400,
        message: 'This feed has no value block.',
    }
    await assert.rejects(api.valueByFeedId({ id: FEED_ID }), noValueBlock)
    await assert.rejects(api.valueByFeedUrl({ url: FEED_URL }), noValueBlock)
    await assert.rejects(
        api.valueByPodcastGUID({ guid: FEED_GUID }),
        noValueBlock,
    )
    const { items } = await api.episodesByPodcastGUID({
        guid: FEED_GUID,
        max: 1,
    })
    const [{ guid }] = items
    await assert.rejects(
        api.valueByEpisodeGUID({ podcastguid: FEED_GUID, episodeguid: guid }),
        { name: 'PodcastIndexError', code: 400 },
    )
    // the batch method leaves the episode out instead
    const batch = await api.valueBatchByEpisodeGUID({
        episodes: { [FEED_GUID]: [guid] },
    })
    assert.deepEqual(batch.value, [])

    const notFound = { name: 'PodcastIndexError', code: 400 }
    await assert.rejects(api.valueByFeedId({ id: FEED_ID_NOT_FOUND }), notFound)
    await assert.rejects(
        api.valueByFeedUrl({ url: FEED_URL_NOT_FOUND }),
        notFound,
    )

    // HTTP 200, with the failure only in the body
    const notFoundInBody = { name: 'PodcastIndexError', code: 200 }
    await assert.rejects(
        api.valueByEpisodeGUID({
            podcastguid: FEED_GUID_VALUE,
            episodeguid: EPISODE_GUID_NOT_FOUND,
        }),
        notFoundInBody,
    )
    await assert.rejects(
        api.valueBatchByEpisodeGUID({
            episodes: { [FEED_GUID_VALUE]: [EPISODE_GUID_NOT_FOUND] },
        }),
        notFoundInBody,
    )
})

test('Stats current', live, async () => {
    const results = await api.statsCurrent()
    assert.equal(results.status, 'true')
    assert.ok(results.stats.feedCountTotal > 0)
    assert.ok(results.stats.episodeCountTotal > 0)
})

test('Categories list', live, async () => {
    const results = await api.categoriesList()
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 10)
    assert.ok(results.count > 10)
    assert.equal(results.feeds[0].id, 1)
    assert.equal(results.feeds[0].name, 'Arts')
})
