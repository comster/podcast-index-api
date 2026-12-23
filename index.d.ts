// Type definitions for podcast-index-api
// Project: https://github.com/comster/podcast-index-api
//
// This file is written by hand. The factory returns an object of API methods,
// which resolve to the raw JSON of the Podcast Index API. Their response types
// come from api-types.d.ts, which is generated from the official API spec:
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

    // The API echoes some parameters in another type than the spec says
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

/** The JSON body that the spec gives for a successful GET request. */
type SpecResponse<Path extends keyof paths> = paths[Path] extends {
    get: { responses: { 200: { content: { 'application/json': infer Body } } } }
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

declare function podcastIndexApi(
    options: podcastIndexApi.PodcastIndexOptions,
): podcastIndexApi.PodcastIndexApi

declare namespace podcastIndexApi {
    /**
     * Raw JSON body returned by `custom()`, which can call any endpoint. The
     * named methods have a specific type instead.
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
            headers: Record<string, string>
            /** `AbortSignal` that enforces `timeoutMs`; unset when it is `0`. */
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
        timeoutMs?: number
        /**
         * Replaces the global `fetch`, for example to use a proxy. It must
         * honor `signal` for timeouts to work.
         */
        fetch?: PodcastIndexFetch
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

        /** Call an arbitrary endpoint path with a query object. */
        custom(
            path: string,
            queries?: Record<string, unknown>,
        ): Promise<PodcastIndexResponse>

        // Search
        searchByTerm(
            q: string,
            val?: string,
            clean?: boolean,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/search/byterm'>>
        searchByTitle(
            q: string,
            val?: string,
            clean?: boolean,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/search/bytitle'>>
        searchEpisodesByPerson(
            q: string,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/search/byperson'>>

        // Podcasts
        podcastsByFeedUrl(
            feedUrl: string,
        ): Promise<EndpointResponse<'/podcasts/byfeedurl'>>
        podcastsByFeedId(
            feedId: number,
        ): Promise<EndpointResponse<'/podcasts/byfeedid'>>
        podcastsByFeedItunesId(
            itunesId: number,
        ): Promise<EndpointResponse<'/podcasts/byitunesid'>>
        podcastsByGUID(
            guid: string,
        ): Promise<EndpointResponse<'/podcasts/byguid'>>
        podcastsByTag(): Promise<EndpointResponse<'/podcasts/bytag'>>
        podcastsTrending(
            max?: number,
            since?: number | null,
            lang?: string | null,
            cat?: string | null,
            notcat?: string | null,
        ): Promise<EndpointResponse<'/podcasts/trending'>>
        podcastsDead(): Promise<EndpointResponse<'/podcasts/dead'>>

        // Add
        addByFeedUrl(
            feedUrl: string,
            chash?: string | null,
            itunesId?: number | null,
        ): Promise<EndpointResponse<'/add/byfeedurl'>>
        addByItunesId(
            itunesId: number,
        ): Promise<EndpointResponse<'/add/byitunesid'>>

        // Episodes
        episodesByFeedId(
            feedId: number,
            since?: number | null,
            max?: number,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/episodes/byfeedid'>>
        episodesByFeedUrl(
            feedUrl: string,
            since?: number | null,
            max?: number,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/episodes/byfeedurl'>>
        episodesByItunesId(
            itunesId: number,
            since?: number | null,
            max?: number,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/episodes/byitunesid'>>
        episodesById(
            id: number,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/episodes/byid'>>
        episodesRandom(
            max?: number,
            lang?: string | null,
            cat?: string | null,
            notcat?: string | null,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/episodes/random'>>

        // Recent
        recentFeeds(
            max?: number,
            since?: number | null,
            cat?: string | null,
            lang?: string | null,
            notcat?: string | null,
        ): Promise<EndpointResponse<'/recent/feeds'>>
        recentEpisodes(
            max?: number,
            excludeString?: string | null,
            before?: number | null,
            fullText?: boolean,
        ): Promise<EndpointResponse<'/recent/episodes'>>
        recentNewFeeds(
            max?: number,
            since?: number | null,
        ): Promise<EndpointResponse<'/recent/newfeeds'>>
        recentSoundbites(
            max?: number,
        ): Promise<EndpointResponse<'/recent/soundbites'>>

        // Value
        valueByFeedId(
            feedId: number,
        ): Promise<EndpointResponse<'/value/byfeedid'>>
        valueByFeedUrl(
            feedUrl: string,
        ): Promise<EndpointResponse<'/value/byfeedurl'>>

        // Categories
        categoriesList(): Promise<EndpointResponse<'/categories/list'>>

        // Notify Hub
        hubPubNotifyById(
            feedId: number,
        ): Promise<EndpointResponse<'/hub/pubnotify'>>
        hubPubNotifyByUrl(
            feedUrl: string,
        ): Promise<EndpointResponse<'/hub/pubnotify'>>
    }
}

export = podcastIndexApi
