// Compiled by `npm run types:check`, never executed. Imports the package by its
// own name, so it sees the types the way an ES module consumer does.

import podcastIndexApi from 'podcast-index-api'
import type {
    Category,
    Episode,
    ItunesPodcast,
    Person,
    Podcast,
    PodcastIndexApi,
    PodcastIndexCustomSettings,
    PodcastIndexFetch,
    PodcastIndexOptions,
    PodcastIndexRequestSettings,
    PodcastIndexResponse,
    SocialInteract,
    Soundbite,
    Transcript,
    Value,
    ValueDestination,
} from 'podcast-index-api'
import type { paths } from '../api-types.js'

/** True only when A and B are the same type; `any` equals nothing but `any`. */
type Equal<A, B> =
    (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
        ? true
        : false
type IsAny<T> = 0 extends 1 & T ? true : false
type IsNever<T> = [T] extends [never] ? true : false
declare function expectTrue<T extends true>(): void

declare const options: PodcastIndexOptions
const api: PodcastIndexApi = podcastIndexApi(options)

// ---- Every named method has a real response type ----

type Result<Name extends keyof PodcastIndexApi> = Awaited<
    ReturnType<PodcastIndexApi[Name]>
>
type NamedMethod = Exclude<keyof PodcastIndexApi, 'api' | 'custom'>
/** The named methods with a response, or a top-level field of one, that is `any` or `never`. */
type Untyped = {
    [Name in NamedMethod]: true extends
        | IsAny<Result<Name>>
        | IsNever<Result<Name>>
        | {
              [Key in keyof Result<Name>]:
                  IsAny<Result<Name>[Key]> | IsNever<Result<Name>[Key]>
          }[keyof Result<Name>]
        ? Name
        : never
}[NamedMethod]
expectTrue<IsNever<Untyped>>()
// custom() can call any endpoint, so it stays loose
expectTrue<IsAny<Result<'custom'>>>()
expectTrue<IsAny<PodcastIndexResponse>>()

// ---- Every endpoint has a method that accepts all its parameters ----

/** The endpoint of every named method. */
interface Endpoints {
    searchByTerm: '/search/byterm'
    searchByTitle: '/search/bytitle'
    searchEpisodesByPerson: '/search/byperson'
    searchMusicByTerm: '/search/music/byterm'
    itunesSearch: '/search'
    itunesLookup: '/lookup'
    podcastsByFeedUrl: '/podcasts/byfeedurl'
    podcastsByFeedId: '/podcasts/byfeedid'
    podcastsByFeedItunesId: '/podcasts/byitunesid'
    podcastsByGUID: '/podcasts/byguid'
    podcastsBatchByGUID: '/podcasts/batch/byguid'
    podcastsByTag: '/podcasts/bytag'
    podcastsByMedium: '/podcasts/bymedium'
    podcastsTrending: '/podcasts/trending'
    podcastsDead: '/podcasts/dead'
    addByFeedUrl: '/add/byfeedurl'
    addByItunesId: '/add/byitunesid'
    episodesByFeedId: '/episodes/byfeedid'
    episodesByFeedUrl: '/episodes/byfeedurl'
    episodesByPodcastGUID: '/episodes/bypodcastguid'
    episodesByItunesId: '/episodes/byitunesid'
    episodesById: '/episodes/byid'
    episodesByGUID: '/episodes/byguid'
    episodesLive: '/episodes/live'
    episodesRandom: '/episodes/random'
    recentFeeds: '/recent/feeds'
    recentEpisodes: '/recent/episodes'
    recentNewFeeds: '/recent/newfeeds'
    recentNewValueFeeds: '/recent/newvaluefeeds'
    recentData: '/recent/data'
    recentSoundbites: '/recent/soundbites'
    valueByFeedId: '/value/byfeedid'
    valueByFeedUrl: '/value/byfeedurl'
    valueByPodcastGUID: '/value/bypodcastguid'
    valueByEpisodeGUID: '/value/byepisodeguid'
    valueBatchByEpisodeGUID: '/value/batch/byepisodeguid'
    statsCurrent: '/stats/current'
    categoriesList: '/categories/list'
    hubPubNotifyById: '/hub/pubnotify'
    hubPubNotifyByUrl: '/hub/pubnotify'
}
expectTrue<Equal<keyof Endpoints, NamedMethod>>()
expectTrue<Equal<Endpoints[NamedMethod], keyof paths>>()

type Options<Name extends NamedMethod> = NonNullable<
    Parameters<PodcastIndexApi[Name]>[0]
>
type SpecParameter<Path extends keyof paths> = paths[Path] extends {
    get: { parameters: { query?: infer Query } }
}
    ? Exclude<keyof NonNullable<Query>, 'pretty'>
    : never
/** The parameters in the spec that a method does not accept, such as `max of recentData`. */
type MissingParameter = {
    [Name in NamedMethod]: `${Exclude<
        SpecParameter<Endpoints[Name]>,
        keyof Options<Name>
    >} of ${Name}`
}[NamedMethod]
// These two share an endpoint, and each takes one of its two parameters
expectTrue<
    Equal<
        MissingParameter,
        'url of hubPubNotifyById' | 'id of hubPubNotifyByUrl'
    >
>()

// ---- Options ----

api.searchByTerm({
    q: 'batman',
    val: 'any',
    max: 5,
    similar: true,
    clean: false,
})
// Optional ones can be null, required ones can't
api.recentFeeds({ max: null, since: undefined, lang: 'en', cat: 'news' })
// @ts-expect-error: q is required
api.searchByTerm({ q: null })
// @ts-expect-error: q is required
api.searchByTerm()
// @ts-expect-error: v2-style call
api.searchByTerm('batman')
// @ts-expect-error: v2-style call
api.episodesRandom(undefined, 'en')
// @ts-expect-error: the API calls it `fulltext`
api.episodesById({ id: 16795090, fullText: true })
// @ts-expect-error: only changes the whitespace of the JSON
api.searchByTerm({ q: 'batman', pretty: true })
// @ts-expect-error: takes no options
api.categoriesList({ max: 5 })
// @ts-expect-error: v2-style call
api.hubPubNotifyById(75075)
// @ts-expect-error: this one takes the ID
api.hubPubNotifyById({ url: 'https://example.com/feed.xml' })

api.podcastsBatchByGUID({ guids: ['917393e3-1b1e-5cef-ace4-edaa54e1f810'] })
api.valueBatchByEpisodeGUID({
    episodes: { '917393e3-1b1e-5cef-ace4-edaa54e1f810': ['PC20141'] },
})
// @ts-expect-error: the GUIDs go in an option
api.podcastsBatchByGUID(['917393e3-1b1e-5cef-ace4-edaa54e1f810'])

// @ts-expect-error: term is required
api.itunesSearch({})
// @ts-expect-error: the API ignores Apple's other parameters
api.itunesSearch({ term: 'batman', limit: 2 })
// @ts-expect-error: id is required
api.itunesLookup({ entity: 'podcast' })
// @ts-expect-error: the only entity in the spec is `podcast`
api.itunesLookup({ id: 1636765656, entity: 'album' })

// Corrections to the parameters in the spec
api.itunesLookup({ id: 1636765656 })
api.itunesLookup({ id: 'id1636765656', entity: undefined })
expectTrue<Equal<Options<'itunesLookup'>['id'], number | string>>()
expectTrue<
    Equal<Options<'itunesLookup'>['entity'], 'podcast' | null | undefined>
>()
api.episodesByFeedId({ id: '75075,920666', newest: true })
api.episodesByGUID({ guid: 'PC2084', feedid: 920666 })
api.recentNewFeeds({ feedid: 920666, desc: true })
expectTrue<Equal<Options<'episodesByFeedId'>['id'], number | string>>()
expectTrue<
    Equal<
        Options<'episodesByGUID'>['feedid'],
        number | string | null | undefined
    >
>()
expectTrue<
    Equal<
        Options<'recentNewFeeds'>['feedid'],
        number | string | null | undefined
    >
>()
expectTrue<Equal<Options<'addByFeedUrl'>['chash'], string | null | undefined>>()
expectTrue<Equal<Options<'addByItunesId'>['id'], number>>()
// @ts-expect-error: the API needs it, although the spec says it is optional
api.podcastsByMedium({})
api.episodesByGUID({ guid: 'g', podcastguid: 'p' })
api.episodesByGUID({ guid: 'g', feedurl: 'u', feedid: null, fulltext: true })
// @ts-expect-error: the API needs the podcast as well
api.episodesByGUID({ guid: 'g' })
// @ts-expect-error: null sends nothing
api.episodesByGUID({ guid: 'g', podcastguid: null })

// `undefined` is allowed too, which matters with `exactOptionalPropertyTypes`
declare const maybe: { max: number | undefined; clean: boolean | undefined }
api.searchByTerm({ q: 'batman', ...maybe })
api.recentNewFeeds({ feedid: undefined })
api.episodesByFeedId({ id: 75075, newest: undefined })
api.addByFeedUrl({ url: 'https://example.com/feed.xml', chash: undefined })
api.podcastsByTag({ 'podcast-value': undefined })
api.categoriesList({}, { signal: undefined, timeoutMs: undefined })
api.custom('x', {}, { method: undefined, body: undefined })
podcastIndexApi({ ...options, timeoutMs: undefined, fetch: undefined })

// ---- Request settings ----

// Not `AbortSignal`, because these tests compile without the types of Node and the DOM
declare const signal: NonNullable<PodcastIndexRequestSettings['signal']>
api.categoriesList({}, { signal, timeoutMs: 5000 })
api.recentFeeds(undefined, { signal: null })
// @ts-expect-error: the controller is not the signal
api.categoriesList({}, { signal: { abort() {}, signal } })
// @ts-expect-error: only custom() can choose the HTTP method
api.categoriesList({}, { method: 'POST' })
const settings: PodcastIndexCustomSettings = { body: ['a'], signal }
api.custom('podcasts/batch/byguid', null, settings)
api.custom('add/byitunesid', { id: 1 }, { method: 'POST', timeoutMs: 0 })

// ---- Top-level fields are required, nested ones are optional ----

const { feeds, count, status } = await api.searchByTerm({ q: 'batman' })
expectTrue<Equal<typeof count, number>>()
expectTrue<Equal<typeof status, 'true' | 'false'>>()
for (const feed of feeds) {
    expectTrue<Equal<typeof feed.title, string | undefined>>()
    expectTrue<Equal<typeof feed.itunesId, number | null | undefined>>()
    // @ts-expect-error: not in the spec
    feed.nope
}

const { items } = await api.episodesByFeedId({ id: 75075 })
expectTrue<
    Equal<(typeof items)[number]['duration'], number | null | undefined>
>()

const added = await api.addByFeedUrl({
    url: 'https://example.com/feed.xml',
})
expectTrue<Equal<typeof added.feedId, number>>()
const notified = await api.hubPubNotifyById({ id: 75075 })
expectTrue<Equal<typeof notified.description, string>>()

const { results, resultCount } = await api.itunesSearch({ term: 'batman' })
expectTrue<Equal<typeof resultCount, number>>()
expectTrue<Equal<typeof results, ItunesPodcast[]>>()
expectTrue<Equal<ItunesPodcast['collectionId'], number | undefined>>()
expectTrue<Equal<Result<'itunesLookup'>['results'], ItunesPodcast[]>>()

// ---- Lookups by ID that find nothing return an empty array ----

/** Whether a field can be an empty array. */
type CanBeEmpty<T> = [] extends T ? true : false
expectTrue<CanBeEmpty<Result<'podcastsByFeedId'>['feed']>>()
expectTrue<CanBeEmpty<Result<'podcastsByFeedItunesId'>['feed']>>()
expectTrue<CanBeEmpty<Result<'podcastsByGUID'>['feed']>>()
expectTrue<CanBeEmpty<Result<'episodesById'>['episode']>>()
expectTrue<CanBeEmpty<Result<'episodesByGUID'>['episode']>>()

const { feed } = await api.podcastsByFeedId({ id: 75075 })
// @ts-expect-error: there may be no podcast
feed.title
if (Array.isArray(feed)) {
    expectTrue<Equal<(typeof feed)['length'], 0>>()
} else {
    expectTrue<Equal<typeof feed.title, string | undefined>>()
    const podcast: Podcast = feed
}

const { episode, id: episodeId } = await api.episodesById({
    id: 16795090,
})
expectTrue<Equal<typeof episodeId, string>>()
// @ts-expect-error: there may be no episode
episode.title
if (Array.isArray(episode)) {
    expectTrue<Equal<(typeof episode)['length'], 0>>()
} else {
    expectTrue<Equal<typeof episode.title, string | undefined>>()
    const same: Episode = episode
}

// These two return an empty `feed` instead of their result
const byPodcast = await api.episodesByPodcastGUID({ guid: 'g' })
expectTrue<Equal<typeof byPodcast.feed, [] | undefined>>()
expectTrue<Equal<typeof byPodcast.count, number | undefined>>()
// @ts-expect-error: there may be no podcast with this GUID
byPodcast.items.length
const valueByPodcast = await api.valueByPodcastGUID({ guid: 'g' })
expectTrue<Equal<typeof valueByPodcast.feed, [] | undefined>>()
expectTrue<Equal<typeof valueByPodcast.value, Value | undefined>>()

// Lookups by URL reject instead, so there is always a podcast
const byUrl = await api.podcastsByFeedUrl({
    url: 'https://example.com/feed.xml',
})
expectTrue<Equal<typeof byUrl.feed.title, string | undefined>>()

// ---- Other corrections to the spec ----

type Query<Name extends keyof PodcastIndexApi> =
    Result<Name> extends { query: infer Q } ? Q : never
expectTrue<Equal<Query<'podcastsByFeedId'>['id'], string | undefined>>()
expectTrue<Equal<Query<'podcastsByFeedItunesId'>['id'], number | undefined>>()
expectTrue<Equal<Query<'podcastsByGUID'>['id'], string | undefined>>()
expectTrue<Equal<Query<'episodesByFeedUrl'>, string>>()
expectTrue<Equal<Query<'episodesByItunesId'>, number>>()
expectTrue<Equal<Query<'episodesByFeedId'>, string | string[]>>()
expectTrue<Equal<Query<'episodesByPodcastGUID'>, number | { guid: string }>>()
expectTrue<Equal<Query<'valueByPodcastGUID'>, { id?: number; guid?: string }>>()

expectTrue<Equal<Result<'episodesByGUID'>['id'], number | string>>()
expectTrue<Equal<Result<'episodesByGUID'>['url'], string | null>>()
expectTrue<
    Equal<Result<'episodesByGUID'>['podcastGuid'], string | null | undefined>
>()

expectTrue<Equal<Result<'episodesRandom'>['max'], number | string>>()
expectTrue<Equal<Result<'recentEpisodes'>['max'], string>>()
expectTrue<Equal<Result<'recentFeeds'>['max'], number | string | null>>()
expectTrue<Equal<Result<'recentFeeds'>['since'], number | string | null>>()
expectTrue<Equal<Result<'podcastsTrending'>['since'], number | string>>()
expectTrue<Equal<Result<'episodesLive'>['max'], string>>()
expectTrue<Equal<Result<'recentNewValueFeeds'>['max'], string | null>>()
expectTrue<Equal<Result<'recentNewValueFeeds'>['since'], number | string>>()
expectTrue<Equal<Result<'recentData'>['max'], number | string>>()
expectTrue<Equal<Result<'recentData'>['since'], number | string>>()
// These two echo `max` as a number, as the spec says
expectTrue<Equal<Result<'podcastsTrending'>['max'], number | null>>()
expectTrue<Equal<Result<'recentNewFeeds'>['max'], number | null>>()

expectTrue<Equal<Result<'recentNewFeeds'>['status'], boolean>>()
expectTrue<Equal<Result<'categoriesList'>['feeds'], Category[]>>()
expectTrue<Equal<Result<'podcastsByTag'>['nextStartAt'], number | undefined>>()
// Optional, not only possibly undefined
expectTrue<
    {} extends Pick<Result<'podcastsByTag'>, 'nextStartAt'> ? true : false
>()

// With only `podcast-valueTimeSplit`, `value` is JSON in a string
const timeSplit = await api.podcastsByTag({ 'podcast-valueTimeSplit': true })
expectTrue<
    Equal<(typeof timeSplit.feeds)[number]['value'], string | undefined>
>()
// @ts-expect-error: not sent in this case
timeSplit.total
const bothTags = await api.podcastsByTag({
    'podcast-value': true,
    'podcast-valueTimeSplit': true,
})
expectTrue<Equal<typeof bothTags.total, number>>()
use(bothTags.feeds[0], undefined)

// Tags that are only known at runtime can give either response
declare const flag: boolean
const eitherTag = await api.podcastsByTag({ 'podcast-valueTimeSplit': flag })
// @ts-expect-error: `value` may be a string
eitherTag.feeds[0]?.value?.destinations
// @ts-expect-error: may not be there
eitherTag.total
if ('total' in eitherTag) {
    expectTrue<Equal<typeof eitherTag.total, number>>()
    use(eitherTag.feeds[0], undefined)
} else {
    expectTrue<
        Equal<(typeof eitherTag.feeds)[number]['value'], string | undefined>
    >()
}
for (const known of [
    await api.podcastsByTag({ max: 3 }),
    await api.podcastsByTag({ 'podcast-value': flag }),
    await api.podcastsByTag({ 'podcast-valueTimeSplit': false }),
    await api.podcastsByTag({
        'podcast-value': true,
        'podcast-valueTimeSplit': flag,
    }),
]) {
    expectTrue<Equal<typeof known.total, number>>()
}

const batch = await api.valueBatchByEpisodeGUID({ episodes: {} })
expectTrue<Equal<(typeof batch.value)[number]['value'], Value | undefined>>()
expectTrue<
    Equal<
        Result<'podcastsBatchByGUID'>['feeds'][number]['valueBlock'],
        string | null | undefined
    >
>()

type Categories = Record<string, string> | null | undefined
expectTrue<Equal<Podcast['categories'], Categories>>()
expectTrue<Equal<(typeof feeds)[number]['categories'], Categories>>()
expectTrue<
    Equal<
        Result<'episodesRandom'>['episodes'][number]['categories'],
        Categories
    >
>()
expectTrue<Equal<ValueDestination['split'], number | null | undefined>>()
expectTrue<Equal<ValueDestination['type'], string | undefined>>()
expectTrue<Equal<NonNullable<Value['model']>['type'], string | undefined>>()
expectTrue<Equal<Podcast['generator'], string | null | undefined>>()
expectTrue<Equal<Podcast['podcastGuid'], string | null | undefined>>()
expectTrue<
    Equal<(typeof feeds)[number]['podcastGuid'], string | null | undefined>
>()
expectTrue<
    Equal<
        Result<'recentNewFeeds'>['feeds'][number]['status'],
        string | undefined
    >
>()
expectTrue<Equal<SocialInteract['uri'], string | undefined>>()
// @ts-expect-error: the API calls it `uri`
type SocialInteractUrl = SocialInteract['url']

// Corrections also apply to nested fields
const { value } = await api.valueByFeedId({ id: 920666 })
expectTrue<
    Equal<
        NonNullable<NonNullable<typeof value>['destinations']>[number]['split'],
        number | null | undefined
    >
>()
expectTrue<
    Equal<
        NonNullable<(typeof items)[number]['socialInteract']>[number]['uri'],
        string | undefined
    >
>()

// ---- Exported names fit what the methods return ----

declare function use(
    podcast: Podcast | undefined,
    episode: Episode | undefined,
): void
use(feeds[0], items[0])
use((await api.searchByTitle({ q: 'batman' })).feeds[0], undefined)
use((await api.podcastsByTag()).feeds[0], undefined)
use((await api.podcastsTrending()).feeds[0], undefined)
use((await api.podcastsDead()).feeds[0], undefined)
use((await api.recentFeeds()).feeds[0], undefined)
use((await api.recentNewFeeds()).feeds[0], undefined)
use((await api.recentNewValueFeeds()).feeds[0], undefined)
use((await api.searchMusicByTerm({ q: 'love' })).feeds[0], undefined)
use((await api.podcastsByMedium({ medium: 'film' })).feeds[0], undefined)
use((await api.podcastsBatchByGUID({ guids: [] })).feeds[0], undefined)
use(undefined, (await api.searchEpisodesByPerson({ q: 'Adam Curry' })).items[0])
use(
    undefined,
    (await api.episodesByFeedUrl({ url: 'https://example.com' })).items[0],
)
use(undefined, (await api.episodesByItunesId({ id: 1441923632 })).items[0])
use(undefined, (await api.episodesRandom()).episodes[0])
use(undefined, (await api.episodesLive()).items[0])
use(undefined, byPodcast.items?.[0])
use(undefined, (await api.recentEpisodes()).items[0])
use(undefined, (await api.episodesByFeedId({ id: 75075 })).liveItems[0])

/** The fields of what a list method returns that an exported type lacks. */
type Missing<Item, Exported> = Exclude<keyof Item, keyof Exported>
type FeedOf<Name extends keyof PodcastIndexApi> =
    Result<Name> extends { feeds: (infer Feed)[] } ? Feed : never
type ItemOf<Name extends keyof PodcastIndexApi> =
    Result<Name> extends { items: (infer Item)[] } ? Item : never
expectTrue<
    IsNever<
        | Missing<FeedOf<'searchByTerm'>, Podcast>
        | Missing<FeedOf<'searchByTitle'>, Podcast>
        | Missing<FeedOf<'podcastsByTag'>, Podcast>
        | Missing<FeedOf<'podcastsTrending'>, Podcast>
        | Missing<FeedOf<'podcastsDead'>, Podcast>
        | Missing<FeedOf<'recentFeeds'>, Podcast>
        | Missing<FeedOf<'recentNewFeeds'>, Podcast>
        | Missing<FeedOf<'recentNewValueFeeds'>, Podcast>
        | Missing<FeedOf<'searchMusicByTerm'>, Podcast>
        | Missing<FeedOf<'podcastsByMedium'>, Podcast>
        | Missing<FeedOf<'podcastsBatchByGUID'>, Podcast>
    >
>()
expectTrue<
    IsNever<
        | Missing<ItemOf<'searchEpisodesByPerson'>, Episode>
        | Missing<ItemOf<'episodesByFeedId'>, Episode>
        | Missing<ItemOf<'episodesByFeedUrl'>, Episode>
        | Missing<ItemOf<'episodesByItunesId'>, Episode>
        | Missing<ItemOf<'recentEpisodes'>, Episode>
        | Missing<ItemOf<'episodesLive'>, Episode>
        | Missing<NonNullable<typeof byPodcast.items>[number], Episode>
        | Missing<Exclude<Result<'episodesByGUID'>['episode'], []>, Episode>
        | Missing<Result<'episodesRandom'>['episodes'][number], Episode>
        | Missing<Result<'episodesByFeedId'>['liveItems'][number], Episode>
    >
>()

declare const someEpisode: Episode
const persons: Person[] | null | undefined = someEpisode.persons
const transcripts: Transcript[] | null | undefined = someEpisode.transcripts
const soundbite: Soundbite | null | undefined = someEpisode.soundbite
const social: SocialInteract[] | null | undefined = someEpisode.socialInteract
const payment: Value | null | undefined = someEpisode.value
const recipients: ValueDestination[] | undefined = payment?.destinations

// ---- Hand-written types ----

const send: PodcastIndexFetch = async () => ({
    status: 200,
    text: async () => '{}',
})
podcastIndexApi({ key: 'k', secret: 's', userAgent: 'u', fetch: send })
// @ts-expect-error: userAgent is required
podcastIndexApi({ key: 'k', secret: 's' })
const error = new podcastIndexApi.PodcastIndexError('Not found.', 404)
expectTrue<Equal<typeof error.code, number | undefined>>()
