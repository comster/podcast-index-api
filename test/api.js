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
    const results = await api.searchByTerm(SEARCH_TERM)
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.query, SEARCH_TERM)
    assert.ok('feeds' in results)
    // assert.equal(results.feeds[0].id, FEED_ID)
    // assert.equal(results.feeds[0].title, FEED_TITLE)
})

test('Search by term (promise)', live, async () => {
    return api.searchByTerm(SEARCH_TERM).then((results) => {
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
    const results = await api.searchByTerm(searchTerm, 'lightning')
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.query, searchTerm)
    assert.ok('feeds' in results)
    // assert.equal(results.feeds[0].id, FEED_ID)
    // assert.equal(results.feeds[0].title, FEED_TITLE)
})

test('Search by title', live, async () => {
    const results = await api.searchByTitle(FEED_TITLE)
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 0)
    assert.equal(results.query, FEED_TITLE)
    assert.ok('feeds' in results)
    assert.equal(results.feeds[0].id, FEED_ID)
    assert.equal(results.feeds[0].title, FEED_TITLE)
})

test('Search episodes by person', live, async () => {
    const results = await api.searchEpisodesByPerson(SEARCH_PERSON)
    assert.equal(results.status, 'true')
    assert.ok(results.items.length > 0)
    assert.equal(results.query, SEARCH_PERSON)
    assert.ok('items' in results)
})

// test('Add feed by URL', live, async () => {
//     const results = await api.addByFeedUrl(FEED_URL)
//     assert.equal(results.status, 'true')
// })

// test('Add feed by iTunes ID', live, async () => {
//     const results = await api.addByItunesId(FEED_ITUNES_ID)
//     console.log(results)
//     assert.equal(results.status, 'true')
// })

test('Episodes By Feed Id', live, async () => {
    const results = await api.episodesByFeedId(FEED_ID)
    // console.log(results)
    assert.ok(results.items.length > 0)
    assert.equal(results.query, FEED_ID.toString())
    // assert.equal(results.items[0].feedId, FEED_ID.toString()) // TODO is it feedid or feedId?
})

test('Episodes By Feed URL', live, async () => {
    const results = await api.episodesByFeedUrl(FEED_URL)
    assert.ok(results.items.length > 0)
    assert.equal(results.query, FEED_URL)
    assert.equal(results.items[0].feedId, FEED_ID)
})

test('Episodes By Feed iTunes ID', live, async () => {
    const results = await api.episodesByItunesId(FEED_ITUNES_ID)
    assert.ok(results.items.length > 0)
    // iTunes-ID lookups echo the query id back as a number (feed-ID lookups return a string)
    assert.equal(results.query, FEED_ITUNES_ID)
    assert.equal(results.items[0].feedId, FEED_ID)
})

test('Episodes By ID', live, async () => {
    const results = await api.episodesById(EPISODE_ID)
    // the top-level id is a string, although the spec says it is a number
    assert.equal(results.id, EPISODE_ID.toString())
    assert.equal(results.episode.id, EPISODE_ID)
})

// Lookups by ID that find nothing succeed, with an empty array for the object
test('Lookups by ID not found', live, async () => {
    const byId = await api.podcastsByFeedId(FEED_ID_NOT_FOUND)
    assert.equal(byId.status, 'true')
    assert.deepEqual(byId.feed, [])

    const byItunesId = await api.podcastsByFeedItunesId(
        FEED_ITUNES_ID_NOT_FOUND,
    )
    assert.deepEqual(byItunesId.feed, [])

    const byGuid = await api.podcastsByGUID(FEED_GUID_NOT_FOUND)
    assert.deepEqual(byGuid.feed, [])
    assert.ok(!('id' in byGuid.query))

    const episode = await api.episodesById(EPISODE_ID_NOT_FOUND)
    assert.deepEqual(episode.episode, [])
})

test('Episodes random', live, async () => {
    const results = await api.episodesRandom(2)
    // the API echoes max as a string when it is sent
    assert.equal(results.max, '2')
    assert.equal(results.count, 2)
    assert.equal(results.episodes.length, 2)
})

test('Podcasts By Feed URL', live, async () => {
    const results = await api.podcastsByFeedUrl(FEED_URL)
    assert.equal(results.query.url, FEED_URL)
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts By Feed URL not found', live, async () => {
    await assert.rejects(api.podcastsByFeedUrl(FEED_URL_NOT_FOUND), {
        name: 'PodcastIndexError',
        code: 400,
    })
})

test('Podcasts By Feed ID', live, async () => {
    const results = await api.podcastsByFeedId(FEED_ID)
    assert.equal(results.query.id, FEED_ID.toString())
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts By Feed iTunes ID', live, async () => {
    const results = await api.podcastsByFeedItunesId(FEED_ITUNES_ID)
    // iTunes-ID lookups echo the query id back as a number (feed-ID lookups return a string)
    assert.equal(results.query.id, FEED_ITUNES_ID)
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts By GUID', live, async () => {
    const results = await api.podcastsByGUID(FEED_GUID)
    assert.equal(results.query.id, FEED_GUID)
    assert.equal(results.feed.id, FEED_ID)
    assert.equal(results.feed.itunesId, FEED_ITUNES_ID)
})

test('Podcasts By tag', live, async () => {
    const results = await api.podcastsByTag()
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 1)
    assert.ok(results.count > 1)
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
    const results = await api.recentFeeds(RECENT_FEEDS_COUNT, null, 'news')
    // console.log(results)
    // assert.equal(results.count, RECENT_FEEDS_COUNT)
    // assert.equal(results.max, RECENT_FEEDS_COUNT.toString())
    assert.equal(results.feeds.length, RECENT_FEEDS_COUNT)
})

test('Recent Feeds in language', live, async () => {
    const results = await api.recentFeeds(RECENT_FEEDS_COUNT, null, null, 'ja')
    // console.log(results)
    // assert.equal(results.count, RECENT_FEEDS_COUNT)
    // assert.equal(results.max, RECENT_FEEDS_COUNT.toString())
    assert.equal(results.feeds.length, RECENT_FEEDS_COUNT)
    assert.equal(results.feeds[0].language, 'ja')
})

test('Recent Episodes', live, async () => {
    const results = await api.recentEpisodes(RECENT_FEEDS_COUNT)
    assert.equal(results.count, RECENT_FEEDS_COUNT)
    assert.equal(results.max, RECENT_FEEDS_COUNT.toString())
    assert.equal(results.items.length, RECENT_FEEDS_COUNT)
})

test('Recent Episodes', live, async () => {
    const results = await api.recentEpisodes(
        RECENT_EPISODES_COUNT,
        RECENT_EPISODES_EXCLUDE,
    )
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

test('Echoed since and max', live, async () => {
    const since = Math.floor(Date.now() / 1000) - 24 * 60 * 60
    const trending = await api.podcastsTrending(3, since)
    assert.equal(trending.since, since.toString())
    // unlike the other lists, these two echo max as a number
    assert.equal(trending.max, 3)
    assert.equal((await api.recentNewFeeds(3)).max, 3)

    const recent = await api.recentFeeds(3, since)
    assert.equal(recent.since, since.toString())
    assert.equal(recent.max, '3')

    const defaults = await api.recentFeeds(null)
    assert.equal(defaults.since, null)
    assert.equal(defaults.max, null)
    assert.equal((await api.episodesRandom()).max, '1')
    assert.equal((await api.recentEpisodes()).max, '10')
})

test('Recent soundbites', live, async () => {
    const results = await api.recentSoundbites(20)
    assert.equal(results.status, 'true')
    assert.ok(results.items.length > 1)
    assert.ok(results.count > 1)
})

test('Value By Feed URL', live, async () => {
    const results = await api.valueByFeedUrl(FEED_URL_VALUE)
    assert.equal(results.query.url, FEED_URL_VALUE)
    assert.ok('value' in results)
})

test('Value By Feed ID', live, async () => {
    const results = await api.valueByFeedId(FEED_ID_VALUE)
    assert.equal(results.query.id, FEED_ID_VALUE.toString())
    assert.ok('value' in results)
})

test('Value not found', live, async () => {
    // Also for a feed that exists but has no value block
    const noValueBlock = {
        name: 'PodcastIndexError',
        code: 400,
        message: 'This feed has no value block.',
    }
    await assert.rejects(api.valueByFeedId(FEED_ID), noValueBlock)
    await assert.rejects(api.valueByFeedUrl(FEED_URL), noValueBlock)

    const notFound = { name: 'PodcastIndexError', code: 400 }
    await assert.rejects(api.valueByFeedId(FEED_ID_NOT_FOUND), notFound)
    await assert.rejects(api.valueByFeedUrl(FEED_URL_NOT_FOUND), notFound)
})

test('Categories list', live, async () => {
    const results = await api.categoriesList()
    assert.equal(results.status, 'true')
    assert.ok(results.feeds.length > 10)
    assert.ok(results.count > 10)
    assert.equal(results.feeds[0].id, 1)
    assert.equal(results.feeds[0].name, 'Arts')
})

// test('Hub pub notify', live, async () => {
//     const results = await api.hubPubNotifyById(75075)
//     assert.equal(results.status, 'true')
//     assert.equal(results.description, 'Feed marked for immediate update.')
// })
