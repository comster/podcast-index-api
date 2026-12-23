// Compiled by `npm run types:check`, never executed. Imports the package by its
// own name, so it sees the types the way an ES module consumer does.

import podcastIndexApi from 'podcast-index-api'
import type {
    Category,
    Episode,
    Person,
    Podcast,
    PodcastIndexApi,
    PodcastIndexFetch,
    PodcastIndexOptions,
    PodcastIndexResponse,
    SocialInteract,
    Soundbite,
    Transcript,
    Value,
    ValueDestination,
} from 'podcast-index-api'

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

// ---- Top-level fields are required, nested ones are optional ----

const { feeds, count, status } = await api.searchByTerm('batman')
expectTrue<Equal<typeof count, number>>()
expectTrue<Equal<typeof status, 'true' | 'false'>>()
for (const feed of feeds) {
    expectTrue<Equal<typeof feed.title, string | undefined>>()
    expectTrue<Equal<typeof feed.itunesId, number | null | undefined>>()
    // @ts-expect-error: not in the spec
    feed.nope
}

const { items } = await api.episodesByFeedId(75075)
expectTrue<
    Equal<(typeof items)[number]['duration'], number | null | undefined>
>()

const added = await api.addByFeedUrl('https://example.com/feed.xml')
expectTrue<Equal<typeof added.feedId, number>>()
const notified = await api.hubPubNotifyById(75075)
expectTrue<Equal<typeof notified.description, string>>()

// ---- Lookups by ID that find nothing return an empty array ----

/** Whether a field can be an empty array. */
type CanBeEmpty<T> = [] extends T ? true : false
expectTrue<CanBeEmpty<Result<'podcastsByFeedId'>['feed']>>()
expectTrue<CanBeEmpty<Result<'podcastsByFeedItunesId'>['feed']>>()
expectTrue<CanBeEmpty<Result<'podcastsByGUID'>['feed']>>()
expectTrue<CanBeEmpty<Result<'episodesById'>['episode']>>()

const { feed } = await api.podcastsByFeedId(75075)
// @ts-expect-error: there may be no podcast
feed.title
if (Array.isArray(feed)) {
    expectTrue<Equal<(typeof feed)['length'], 0>>()
} else {
    expectTrue<Equal<typeof feed.title, string | undefined>>()
    const podcast: Podcast = feed
}

const { episode, id: episodeId } = await api.episodesById(16795090)
expectTrue<Equal<typeof episodeId, string>>()
// @ts-expect-error: there may be no episode
episode.title
if (Array.isArray(episode)) {
    expectTrue<Equal<(typeof episode)['length'], 0>>()
} else {
    expectTrue<Equal<typeof episode.title, string | undefined>>()
    const same: Episode = episode
}

// Lookups by URL reject instead, so there is always a podcast
const byUrl = await api.podcastsByFeedUrl('https://example.com/feed.xml')
expectTrue<Equal<typeof byUrl.feed.title, string | undefined>>()

// ---- Other corrections to the spec ----

type Query<Name extends keyof PodcastIndexApi> =
    Result<Name> extends { query: infer Q } ? Q : never
expectTrue<Equal<Query<'podcastsByFeedId'>['id'], string | undefined>>()
expectTrue<Equal<Query<'podcastsByFeedItunesId'>['id'], number | undefined>>()
expectTrue<Equal<Query<'podcastsByGUID'>['id'], string | undefined>>()
expectTrue<Equal<Query<'episodesByFeedUrl'>, string>>()
expectTrue<Equal<Query<'episodesByItunesId'>, number>>()

expectTrue<Equal<Result<'episodesRandom'>['max'], number | string>>()
expectTrue<Equal<Result<'recentEpisodes'>['max'], string>>()
expectTrue<Equal<Result<'recentFeeds'>['max'], number | string | null>>()
expectTrue<Equal<Result<'recentFeeds'>['since'], number | string | null>>()
expectTrue<Equal<Result<'podcastsTrending'>['since'], number | string>>()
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
const { value } = await api.valueByFeedId(920666)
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
use((await api.searchByTitle('batman')).feeds[0], undefined)
use((await api.podcastsByTag()).feeds[0], undefined)
use((await api.podcastsTrending()).feeds[0], undefined)
use((await api.podcastsDead()).feeds[0], undefined)
use((await api.recentFeeds()).feeds[0], undefined)
use((await api.recentNewFeeds()).feeds[0], undefined)
use(undefined, (await api.searchEpisodesByPerson('Adam Curry')).items[0])
use(undefined, (await api.episodesByFeedUrl('https://example.com')).items[0])
use(undefined, (await api.episodesByItunesId(1441923632)).items[0])
use(undefined, (await api.episodesRandom()).episodes[0])
use(undefined, (await api.recentEpisodes()).items[0])
use(undefined, (await api.episodesByFeedId(75075)).liveItems[0])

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
    >
>()
expectTrue<
    IsNever<
        | Missing<ItemOf<'searchEpisodesByPerson'>, Episode>
        | Missing<ItemOf<'episodesByFeedId'>, Episode>
        | Missing<ItemOf<'episodesByFeedUrl'>, Episode>
        | Missing<ItemOf<'episodesByItunesId'>, Episode>
        | Missing<ItemOf<'recentEpisodes'>, Episode>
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
