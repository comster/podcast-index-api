// Type definitions for podcast-index-api
// Project: https://github.com/comster/podcast-index-api
//
// This file is written by hand. The factory returns an object of API methods,
// which resolve to the raw JSON of the Podcast Index API. Their option and response
// types come from api-types.d.ts, which is generated from the official API spec:
// https://podcastindex-org.github.io/docs-api/

import type { components, paths } from './api-types'

type Schemas = components['schemas']

// ---- Corrections -----------------------------------------------------------
// Where the live API differs from the spec, as checked on 2026-12-23 against
// spec 1.12.1. Correct the types here, never in api-types.d.ts.

/**
 * Corrections to a field wherever a field of that name appears. The `type` of a
 * transcript and the `protocol` of a social link need none: the API turns other
 * values into one from the spec, such as `application/x-subrip` into
 * `application/srt`, and `atproto` into `activitypub`.
 */
interface FieldCorrections {
    // The spec describes no keys, which generates an object without any
    categories: Record<string, string> | null
    // Not nullable in the spec
    generator: string | null
    podcastGuid: string | null
    // `type` is copied from the feed, so it can be anything, not only the values
    // in the spec
    model: Fixed<Schemas['model_v4v'], { type?: string }>
    destinations: podcastIndexApi.ValueDestination[]
    // The spec calls the `uri` of an item `url`
    socialInteract: podcastIndexApi.SocialInteract[] | null
    // Not nullable in the spec
    valueBlock: string | null
}

/** Corrections to the top-level fields of one endpoint's response. */
interface ResponseCorrections {
    // A lookup by ID that finds nothing succeeds, with an empty array in place of
    // the object. Lookups by URL reject instead.
    '/podcasts/byfeedid': {
        /** The podcast, or an empty array when nothing matches. */
        feed: Corrected<Schemas['feed_podcast']> | []
    }
    '/podcasts/byitunesid': {
        /** The podcast, or an empty array when nothing matches. */
        feed: Corrected<Schemas['feed_itunes']> | []
        /** The iTunes ID passed to the request, as a number. */
        query: { id?: number }
    }
    '/podcasts/byguid': {
        /** The podcast, or an empty array when nothing matches. */
        feed: Corrected<Schemas['feed_podcast']> | []
        /** `id` is the GUID, not the feed ID. It is absent when nothing matches. */
        query: { guid?: string; id?: string }
    }
    '/episodes/byid': {
        /** The episode, or an empty array when nothing matches. */
        episode: Corrected<Schemas['episode_object']> | []
        /** The episode ID passed to the request, as a string. */
        id: string
    }
    '/episodes/byguid': {
        /** The episode, or an empty array when nothing matches. */
        episode: Corrected<SpecResponse<'/episodes/byguid'>['episode']> | []
        /** The feed ID: a string when `feedid` was passed, else a number. */
        id: number | string
        /** The `feedurl` passed to the request, else null. */
        url: string | null
        /**
         * The `podcastguid` passed to the request, else null. Absent when nothing
         * matches.
         */
        podcastGuid?: string | null
    }
    // These two return `feed: []` in place of their result
    '/episodes/bypodcastguid': {
        /** Absent when no podcast has this GUID. */
        items?: Corrected<SpecResponse<'/episodes/bypodcastguid'>['items']>
        /** Absent when no podcast has this GUID. */
        count?: number
        /** An empty array when no podcast has this GUID, else absent. */
        feed?: []
        /** The feed ID, or an object with the GUID when no podcast has it. */
        query: number | { guid: string }
    }
    '/value/bypodcastguid': {
        /** Absent when no podcast has this GUID. */
        value?: podcastIndexApi.Value
        /** An empty array when no podcast has this GUID, else absent. */
        feed?: []
        /** `id` is the feed ID. When no podcast has this GUID, there is only `guid`. */
        query: { id?: number; guid?: string }
    }

    '/value/batch/byepisodeguid': {
        /** The episodes that were found and have a value block. */
        value: {
            /** The GUID of the podcast. */
            podcastGuid?: string
            /** The GUID of the episode. */
            guid?: string
            /** Name of the feed */
            feedTitle?: string
            /** The title of the episode. */
            title?: string
            // The spec puts the fields of this object one level up
            value?: podcastIndexApi.Value
        }[]
    }

    // The API echoes some parameters in another type than the spec says
    '/episodes/byfeedid': {
        /** The ID passed to the request, or an array when there were several. */
        query: string | string[]
    }
    '/episodes/byfeedurl': {
        /** The feed URL passed to the request. */
        query: string
    }
    '/episodes/byitunesid': {
        /** The iTunes ID passed to the request, as a number. */
        query: number
    }
    '/podcasts/trending': {
        /** A string when `since` was passed to the request, else a number. */
        since: number | string
    }
    '/episodes/random': {
        /**
         * The `max` sent to the API, as a string. The client sends its default
         * when you pass none. It is a number only when `max` was `null`.
         */
        max: number | string
    }
    '/recent/episodes': {
        /** The `max` that the API used, always as a string. */
        max: string
    }
    '/episodes/live': {
        /** The `max` that the API used, always as a string. */
        max: string
    }
    '/recent/newvaluefeeds': {
        /** The `max` passed to the request, as a string, else null. */
        max: string | null
        /** A string when `since` was passed to the request, else a number. */
        since: number | string
    }
    '/recent/data': {
        /** A string when `max` was passed to the request, else a number. */
        max: number | string
        /** A string when `since` was passed to the request, else a number. */
        since: number | string
    }
    '/recent/feeds': {
        /**
         * The `max` sent to the API, as a string. The client sends its default
         * when you pass none. It is null only when `max` was `null`.
         */
        max: number | string | null
        /** A string when `since` was passed to the request. */
        since: number | string | null
    }

    '/podcasts/bytag': {
        /** Feed ID at which the next batch starts. Not always returned. */
        nextStartAt?: number
    }
    '/recent/newfeeds': {
        /** A boolean, unlike the status of every other endpoint. */
        status: boolean
        /** List of feeds matching request */
        feeds: Fixed<
            Schemas['feeds_recent_new'][number],
            {
                /** Such as `confirmed`, `unconfirmed` or `pending`. */
                status?: string
            }
        >[]
    }
    '/categories/list': {
        /** All categories. Never null, although the spec allows it. */
        feeds: podcastIndexApi.Category[]
    }
}

/** Corrections to the query parameters of one endpoint. */
interface ParameterCorrections {
    '/episodes/byfeedid': {
        /**
         * The Podcast Index feed ID, or up to 200 IDs in one string, separated by
         * commas.
         */
        id: number | string
        /**
         * Return only the newest episode of each podcast. The API looks for them in
         * the `max` latest episodes of all the podcasts together, and leaves out the
         * podcasts that have none there. The client therefore sends `max: 1000` with
         * it, unless you pass another `max`.
         */
        newest?: boolean | null | undefined
    }
    // The spec allows only a string, although these are feed IDs
    '/episodes/byguid': {
        /** The Podcast Index feed ID. */
        feedid?: number | string | null | undefined
    }
    '/recent/newfeeds': {
        /**
         * The Podcast Index feed ID to start from, or to go to when `desc` is set.
         * With it, the API ignores `since`.
         */
        feedid?: number | string | null | undefined
    }
    // The spec allows only a number, but shows an ID with a prefix in an example. It
    // requires `entity`, which the client sends.
    '/lookup': {
        /**
         * The iTunes ID of one podcast, such as `1636765656` or `'id1636765656'`. The
         * API finds nothing for a list of IDs.
         */
        id: number | string
        /**
         * The client sends `podcast` by default, because the spec requires it. The API
         * ignores the value and always returns the podcast. For its episodes, use
         * `episodesByItunesId()`.
         */
        entity?: SpecQuery<'/lookup'>['entity'] | null | undefined
    }
    // Required in the spec
    '/add/byfeedurl': {
        /**
         * The md5 hash of some fields of the feed, in hex format. It makes it easier
         * for the API to find duplicates. The API docs say how to compute it.
         */
        chash?: string | null | undefined
    }
    // Optional in the spec, but nothing works without them
    '/add/byitunesid': {
        /** The iTunes ID of the podcast. */
        id: number
    }
    '/podcasts/bymedium': {
        /** The medium to list the podcasts of. */
        medium: NonNullable<SpecQuery<'/podcasts/bymedium'>['medium']>
    }
}

// ---- Mapping ---------------------------------------------------------------

/** A type from the spec with `FieldCorrections` applied at every level. */
type Corrected<T> = T extends readonly (infer Item)[]
    ? Corrected<Item>[]
    : T extends object
      ? {
            [K in keyof T]: K extends keyof FieldCorrections
                ? FieldCorrections[K]
                : Corrected<T[K]>
        }
      : T

/** What the spec says about an endpoint. Every method uses GET if it can. */
type Operation<Path extends keyof paths> = paths[Path] extends {
    get: infer Get
}
    ? Get
    : paths[Path] extends { post: infer Post }
      ? Post
      : never

/** The JSON body that the spec gives for a successful request. */
type SpecResponse<Path extends keyof paths> =
    Operation<Path> extends {
        responses: { 200: { content: { 'application/json': infer Body } } }
    }
        ? Body
        : never

/** The query parameters that the spec gives for an endpoint. */
type SpecQuery<Path extends keyof paths> =
    Operation<Path> extends { parameters: { query?: infer Query } }
        ? NonNullable<Query>
        : never

/** The JSON body that the spec gives for a POST request. */
type SpecBody<Path extends keyof paths> =
    Operation<Path> extends {
        requestBody: { content: { 'application/json': infer Body } }
    }
        ? Body
        : never

/**
 * One object type with the fields of every type in a list. The first type that
 * has a field defines it. A plain intersection would declare shared fields more
 * than once, and editors would repeat their descriptions.
 */
type Merged<Types extends unknown[]> = Types extends [
    infer First,
    ...infer Rest,
]
    ? First & Omit<Merged<Rest>, keyof First>
    : {}

/** `T` with the fields in `Fixes` replaced, as one object type. */
type Fixed<T, Fixes> = Flatten<Omit<T, keyof Fixes> & Fixes>
type Flatten<T> = { [K in keyof T]: T[K] }

/**
 * What a method resolves to. The spec marks no field as required, but the API
 * always sends the top-level ones, so those are required here.
 */
type EndpointResponse<Path extends keyof paths> = Fixed<
    Required<Corrected<SpecResponse<Path>>>,
    Path extends keyof ResponseCorrections ? ResponseCorrections[Path] : {}
>

/** What `podcastsByTag` resolves to with only `podcast-valueTimeSplit`. */
type TimeSplitResponse = Fixed<
    Omit<EndpointResponse<'/podcasts/bytag'>, 'total'>,
    {
        /** List of feeds matching request */
        feeds: Fixed<
            EndpointResponse<'/podcasts/bytag'>['feeds'][number],
            {
                /** The `Value` object as a JSON string. */
                value?: string
            }
        >[]
    }
>

/**
 * The options of a method: the endpoint's query parameters, except `pretty`, which
 * only changes the whitespace of the JSON. The optional ones can be null as well,
 * which sends nothing, not even the client's default. `undefined` is spelled out for
 * projects that use `exactOptionalPropertyTypes`.
 */
type EndpointOptions<Path extends keyof paths> = Fixed<
    {
        [K in keyof SpecQuery<Path> as Exclude<K, 'pretty'>]: {} extends Pick<
            SpecQuery<Path>,
            K
        >
            ? SpecQuery<Path>[K] | null | undefined
            : SpecQuery<Path>[K]
    },
    Path extends keyof ParameterCorrections ? ParameterCorrections[Path] : {}
>

/** `T` with at least one of its optional `Keys` set. */
type WithOneOf<T, Keys extends keyof T> = {
    [Key in Keys]: Flatten<Omit<T, Key> & { [K in Key]-?: NonNullable<T[Key]> }>
}[Keys]

/** The options of `podcastsByTag` besides the tags. */
type TagPage = Omit<
    EndpointOptions<'/podcasts/bytag'>,
    'podcast-value' | 'podcast-valueTimeSplit'
>

/** The options of a method whose endpoint has no parameters. */
type NoOptions = Record<string, never>

declare function podcastIndexApi(
    options: podcastIndexApi.PodcastIndexOptions,
): podcastIndexApi.PodcastIndexApi

declare namespace podcastIndexApi {
    /**
     * Raw JSON body returned by `custom()`, which can call any endpoint under
     * `/api/1.0`. The named methods have a specific type instead.
     */
    type PodcastIndexResponse = any

    // Common shapes. Every field is optional, because which ones the API sends
    // depends on the method and on the feed.

    /**
     * A podcast, with the fields of both the full record and the lists of
     * podcasts. Each method sends some of them.
     */
    type Podcast = Corrected<
        Merged<
            [
                Schemas['feed_podcast'],
                Schemas['feed_search'],
                Schemas['feed_bytag'],
                Schemas['feed_trending'],
                Schemas['feed_dead'],
                Schemas['feeds_recent'][number],
                Schemas['feed_podcast_batch'],
                ResponseCorrections['/recent/newfeeds']['feeds'][number],
            ]
        >
    >
    /**
     * An episode, with the fields of single episodes, episode lists and live
     * items. Each method sends some of them.
     */
    type Episode = Corrected<
        Merged<
            [
                Schemas['item_podcast'],
                Schemas['episode_object'],
                Schemas['item_search_byperson'],
                Schemas['item_podcast_random'],
                Schemas['liveitem_podcast'],
            ]
        >
    >
    /**
     * A podcast in the format of Apple's iTunes API, from `itunesSearch()` and
     * `itunesLookup()`. Unlike in Apple's API, `releaseDate` is the time of the
     * request, not the date of the latest episode.
     */
    type ItunesPodcast = Corrected<Schemas['itunes_results']>
    /** How to send payments to a podcast or episode ("Value for Value"). */
    type Value = Corrected<NonNullable<Schemas['value']>>
    /** One recipient of a payment. */
    type ValueDestination = Fixed<
        Schemas['destination_v4v'],
        {
            /** Usually `node` or `lnaddress`, but copied from the feed as is. */
            type?: string
            /** Share of the payment that this recipient should receive. */
            split?: number | null
        }
    >
    /** A category from `categoriesList()`. */
    type Category = Corrected<Schemas['feed_categories']>
    /** A host, guest or other person credited on an episode. */
    type Person = Corrected<Schemas['person']>
    /** A link to a transcript of an episode. */
    type Transcript = Corrected<Schemas['transcript']>
    /** A highlighted part of an episode. */
    type Soundbite = Corrected<NonNullable<Schemas['soundbite']>>
    /** A link to a place where people discuss an episode. */
    type SocialInteract = Fixed<
        Omit<Schemas['socialInteract_item'], 'url'>,
        {
            /** URI of the root post or comment. */
            uri?: string
        }
    >

    /**
     * The parts of `fetch` the client uses. The global `fetch` and undici's
     * `fetch` both match.
     */
    type PodcastIndexFetch = (
        url: string,
        init: {
            method: string
            headers: Record<string, string>
            /** The JSON body of a POST request. */
            body?: string
            /**
             * `AbortSignal` that enforces `timeoutMs` and passes on the caller's
             * own `signal`; unset when there is neither.
             */
            signal?: any
        },
    ) => Promise<{ status: number; text(): Promise<string> }>

    interface PodcastIndexOptions {
        /** API key from https://api.podcastindex.org/ */
        key: string
        /** API secret from https://api.podcastindex.org/ */
        secret: string
        /** Identifies your app. The API rejects generic or sample values. */
        userAgent: string
        /**
         * Milliseconds to wait for a complete response, as an integer. Defaults
         * to `30000`; `0` turns this limit off. The limits of Node's built-in
         * `fetch` still apply: 10 seconds to connect, 300 seconds for the
         * headers and 300 seconds between body chunks.
         */
        timeoutMs?: number | undefined
        /**
         * Replaces the global `fetch`, for example to use a proxy. It must
         * honor `signal` for timeouts and cancellation to work.
         */
        fetch?: PodcastIndexFetch | undefined
    }

    /** Settings for one request, the second argument of every named method. */
    interface PodcastIndexRequestSettings {
        /**
         * An `AbortSignal` that cancels the request. The method then rejects with
         * the signal's own `reason`, not with a `PodcastIndexError`.
         */
        signal?:
            | {
                  readonly aborted: boolean
                  readonly reason: any
                  addEventListener(type: 'abort', listener: () => void): void
                  removeEventListener(type: 'abort', listener: () => void): void
              }
            | null
            | undefined
        /** Replaces the client's `timeoutMs` for this request. */
        timeoutMs?: number | undefined
    }

    /** Settings for one request of `custom()`, its third argument. */
    interface PodcastIndexCustomSettings extends PodcastIndexRequestSettings {
        /** Defaults to `'POST'` when there is a `body`, else to `'GET'`. */
        method?: string | undefined
        /** Sent as JSON. */
        body?: unknown
    }

    /** Error thrown for a failed API request. */
    class PodcastIndexError extends Error {
        name: 'PodcastIndexError'
        /** HTTP status code, or `undefined` when no complete response arrived. */
        code?: number
        /** Parsed JSON error payload from the API, when available. */
        body?: any
        /**
         * The original error for a network failure. For a timeout, an error
         * whose `name` is `'TimeoutError'`.
         */
        cause?: unknown
        constructor(
            message: string,
            code?: number,
            body?: any,
            options?: { cause?: unknown },
        )
    }

    interface PodcastIndexApi {
        /**
         * Low-level signed request. Unlike the named methods it does NOT reject
         * on API errors: it resolves with the status code and body of every
         * HTTP response, with `body` as text when it is not JSON. It rejects
         * with a `PodcastIndexError` only when no complete response arrived.
         */
        api(path: string): Promise<{ statusCode: number; body: any }>

        /**
         * Call an arbitrary endpoint path. In the query, `true` sends a flag, and
         * `false`, `null` and `undefined` send nothing. Other values must be strings
         * or numbers.
         */
        custom(
            path: string,
            query?: Record<string, unknown> | null,
            settings?: PodcastIndexCustomSettings,
        ): Promise<PodcastIndexResponse>

        // Search
        searchByTerm(
            options: EndpointOptions<'/search/byterm'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/search/byterm'>>
        searchByTitle(
            options: EndpointOptions<'/search/bytitle'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/search/bytitle'>>
        searchEpisodesByPerson(
            options: EndpointOptions<'/search/byperson'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/search/byperson'>>
        /** Like `searchByTerm`, but only for podcasts with the medium `music`. */
        searchMusicByTerm(
            options: EndpointOptions<'/search/music/byterm'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/search/music/byterm'>>

        // Replacements for Apple's iTunes API
        /**
         * Search like Apple's iTunes API does. Finds only podcasts that have an
         * iTunes ID; `searchByTerm()` finds the others too. The API ignores Apple's
         * other parameters, such as `limit`. The request is sent without your key.
         */
        itunesSearch(
            options: EndpointOptions<'/search'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/search'>>
        /**
         * Look up one podcast like Apple's iTunes API does. Resolves with an empty
         * list when there is none. The request is sent without your key.
         */
        itunesLookup(
            options: EndpointOptions<'/lookup'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/lookup'>>

        // Podcasts
        podcastsByFeedUrl(
            options: EndpointOptions<'/podcasts/byfeedurl'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/byfeedurl'>>
        podcastsByFeedId(
            options: EndpointOptions<'/podcasts/byfeedid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/byfeedid'>>
        podcastsByFeedItunesId(
            options: EndpointOptions<'/podcasts/byitunesid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/byitunesid'>>
        podcastsByGUID(
            options: EndpointOptions<'/podcasts/byguid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/byguid'>>
        /**
         * Resolves with the podcasts that were found, and rejects when there are
         * none.
         */
        podcastsBatchByGUID(
            options: {
                /** The GUIDs of the podcasts. */
                guids: SpecBody<'/podcasts/batch/byguid'>
            },
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/batch/byguid'>>
        /**
         * With only `podcast-valueTimeSplit`, the API returns each `value` as a
         * JSON string, and no `total`.
         */
        podcastsByTag(
            options: {
                'podcast-valueTimeSplit': true
                'podcast-value'?: false | null | undefined
            } & TagPage,
            settings?: PodcastIndexRequestSettings,
        ): Promise<TimeSplitResponse>
        /** Sends `podcast-value` unless `podcast-valueTimeSplit` is set. */
        podcastsByTag(
            options?: (
                | {
                      'podcast-value'?: boolean | null | undefined
                      'podcast-valueTimeSplit'?: false | null | undefined
                  }
                | {
                      'podcast-value': true
                      'podcast-valueTimeSplit'?: boolean | null | undefined
                  }
            ) &
                TagPage,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/bytag'>>
        /**
         * For tags that are only known at runtime. Check for `total` to tell the two
         * responses apart: `'total' in response`.
         */
        podcastsByTag(
            options: EndpointOptions<'/podcasts/bytag'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/bytag'> | TimeSplitResponse>
        /**
         * The API ignores `max` and returns every podcast with the medium, which can
         * be thousands.
         */
        podcastsByMedium(
            options: EndpointOptions<'/podcasts/bymedium'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/bymedium'>>
        podcastsTrending(
            options?: EndpointOptions<'/podcasts/trending'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/trending'>>
        podcastsDead(
            options?: NoOptions,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/podcasts/dead'>>

        // Add
        addByFeedUrl(
            options: EndpointOptions<'/add/byfeedurl'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/add/byfeedurl'>>
        addByItunesId(
            options: EndpointOptions<'/add/byitunesid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/add/byitunesid'>>

        // Episodes
        episodesByFeedId(
            options: EndpointOptions<'/episodes/byfeedid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/byfeedid'>>
        episodesByFeedUrl(
            options: EndpointOptions<'/episodes/byfeedurl'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/byfeedurl'>>
        episodesByPodcastGUID(
            options: EndpointOptions<'/episodes/bypodcastguid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/bypodcastguid'>>
        episodesByItunesId(
            options: EndpointOptions<'/episodes/byitunesid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/byitunesid'>>
        episodesById(
            options: EndpointOptions<'/episodes/byid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/byid'>>
        /**
         * Needs `podcastguid`, `feedid` or `feedurl` as well, because the GUID of an
         * episode is only unique within its podcast.
         */
        episodesByGUID(
            options: WithOneOf<
                EndpointOptions<'/episodes/byguid'>,
                'podcastguid' | 'feedid' | 'feedurl'
            >,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/byguid'>>
        episodesLive(
            options?: EndpointOptions<'/episodes/live'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/live'>>
        episodesRandom(
            options?: EndpointOptions<'/episodes/random'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/episodes/random'>>

        // Recent
        recentFeeds(
            options?: EndpointOptions<'/recent/feeds'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/recent/feeds'>>
        recentEpisodes(
            options?: EndpointOptions<'/recent/episodes'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/recent/episodes'>>
        recentNewFeeds(
            options?: EndpointOptions<'/recent/newfeeds'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/recent/newfeeds'>>
        recentNewValueFeeds(
            options?: EndpointOptions<'/recent/newvaluefeeds'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/recent/newvaluefeeds'>>
        recentData(
            options?: EndpointOptions<'/recent/data'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/recent/data'>>
        recentSoundbites(
            options?: EndpointOptions<'/recent/soundbites'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/recent/soundbites'>>

        // Value
        valueByFeedId(
            options: EndpointOptions<'/value/byfeedid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/value/byfeedid'>>
        valueByFeedUrl(
            options: EndpointOptions<'/value/byfeedurl'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/value/byfeedurl'>>
        valueByPodcastGUID(
            options: EndpointOptions<'/value/bypodcastguid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/value/bypodcastguid'>>
        valueByEpisodeGUID(
            options: EndpointOptions<'/value/byepisodeguid'>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/value/byepisodeguid'>>
        /**
         * Resolves with the value blocks that were found, and rejects when there are
         * none.
         */
        valueBatchByEpisodeGUID(
            options: {
                /** The GUIDs of the episodes, by the GUID of their podcast. */
                episodes: SpecBody<'/value/batch/byepisodeguid'>
            },
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/value/batch/byepisodeguid'>>

        // Stats
        statsCurrent(
            options?: NoOptions,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/stats/current'>>

        // Categories
        categoriesList(
            options?: NoOptions,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/categories/list'>>

        // Notify Hub
        hubPubNotifyById(
            options: Required<Pick<SpecQuery<'/hub/pubnotify'>, 'id'>>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/hub/pubnotify'>>
        hubPubNotifyByUrl(
            options: Required<Pick<SpecQuery<'/hub/pubnotify'>, 'url'>>,
            settings?: PodcastIndexRequestSettings,
        ): Promise<EndpointResponse<'/hub/pubnotify'>>
    }
}

export = podcastIndexApi
