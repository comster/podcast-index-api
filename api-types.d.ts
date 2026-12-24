/**
 * GENERATED FILE, DO NOT EDIT. Run `npm run types:generate` instead.
 *
 * Generated from the Podcast Index API spec, version 1.12.1:
 * https://podcastindex-org.github.io/docs-api/pi_api.json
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

export interface paths {
    "/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search
         * @description Replaces the Apple search API but returns data from the Podcast Index database.
         *
         *
         *     Note: No API key needed for this endpoint.
         *
         *
         *     Example:
         *
         *       - Apple: https://itunes.apple.com/search?media=podcast&entity=podcast&term=batman
         *       - PodcastIndex: https://api.podcastindex.org/search?term=batman
         */
        get: operations["search"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/lookup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Lookup
         * @description Replaces the Apple podcast lookup API but returns data from the Podcast Index database.
         *
         *
         *     Note: No API key needed for this endpoint.
         *
         *
         *     Example:
         *
         *       - Apple: https://itunes.apple.com/lookup?media=podcast&entity=podcast&id=1636765656
         *       - PodcastIndex: https://api.podcastindex.org/lookup?entity=podcast&id=1636765656
         */
        get: operations["lookup"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/byterm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Podcasts
         * @description This call returns all of the feeds that match the search terms in the `title`, `author` or `owner` of the feed.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/search/byterm?q=batman+university&pretty
         */
        get: operations["search/byterm"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/bytitle": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Podcasts by Title
         * @description This call returns all of the feeds where the `title` of the feed matches the search term (ignores case).
         *
         *
         *     Example "everything everywhere daily" will match the podcast
         *     [Everything Everywhere Daily](https://podcastindex.org/podcast/437685) by "everything everywhere" will not.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/search/bytitle?q=everything+everywhere+daily&pretty
         */
        get: operations["search/bytitle"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/byperson": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Episodes by Person
         * @description This call returns all of the episodes where the specified person is mentioned.
         *
         *
         *     It searches the following fields:
         *
         *       - Person tags
         *       - Episode title
         *       - Episode description
         *       - Feed owner
         *       - Feed author
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/search/byperson?q=adam%20curry&pretty
         *       - https://api.podcastindex.org/api/1.0/search/byperson?q=Martin+Mouritzen&pretty
         *       - https://api.podcastindex.org/api/1.0/search/byperson?q=Klaus+Schwab&pretty
         */
        get: operations["search/byperson"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/music/byterm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Music Podcasts
         * @description This call returns all of the feeds that match the search terms in the `title`, `author` or `owner` of the <feed></feed>
         *     where the [medium](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#medium) is `music`.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/search/music/byterm?q=able+kirby&pretty
         */
        get: operations["search/music/byterm"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/byfeedid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed ID
         * @description This call returns everything we know about the feed from the PodcastIndex ID
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=75075&pretty
         *       - Includes `value` and `funding`: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
         */
        get: operations["podcasts/byfeedid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/byfeedurl": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed URL
         * @description This call returns everything we know about the feed from the feed URL
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/podcasts/byfeedurl?url=https://feeds.theincomparable.com/batmanuniversity&pretty
         *       - Includes `value` and `funding`: https://api.podcastindex.org/api/1.0/podcasts/byfeedurl?url=https://engineered.network/pragmatic/feed/index.xml&pretty
         */
        get: operations["podcasts/byfeedurl"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/byitunesid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By iTunes ID
         * @description This call returns everything we know about the feed from the iTunes ID
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/podcasts/byitunesid?id=1441923632&pretty
         */
        get: operations["podcasts/byitunesid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/byguid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By GUID
         * @description This call returns everything we know about the feed from the feed's GUID.
         *
         *
         *     The GUID is a unique, global identifier for the podcast. See the namespace spec for
         *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/podcasts/byguid?guid=9b024349-ccf0-5f69-a609-6b82873eab3c&pretty
         *       - Includes `value` and `funding`: https://api.podcastindex.org/api/1.0/podcasts/byguid?guid=9b024349-ccf0-5f69-a609-6b82873eab3c&pretty
         */
        get: operations["podcasts/byguid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/bytag": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Tag
         * @description This call returns all feeds that support the specified
         *     [podcast namespace](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md) tag.
         *
         *
         *     The only supported tags are:
         *       - `podcast:value` using the `podcast-value` parameter
         *       - `podcast:valueTimeSplit` using the `podcast-valueTimeSplit` parameter
         *
         *
         *     Only the `podcast-value` or `podcast-valueTimeSplit` parameter should be used. If multiple are specified, the
         *     first parameter is used and the others are ignored.
         *
         *
         *     When called without a `start_at` value, the top 500 feeds sorted by popularity are returned in descending order.
         *
         *
         *     When called with a `start_at` value, the feeds are returned sorted by the `feedId` starting with the specified value
         *     up to the max number of feeds to return. The `nextStartAt` specifies the value to pass to the next `start_at`.
         *     Repeat this sequence until no items are returned.
         *
         *
         *     Examples:
         *       - https://api.podcastindex.org/api/1.0/podcasts/bytag?podcast-value&max=200&pretty
         *       - https://api.podcastindex.org/api/1.0/podcasts/bytag?podcast-value&max=200&start_at=1&pretty
         *       - https://api.podcastindex.org/api/1.0/podcasts/bytag?podcast-valueTimeSplit&pretty
         */
        get: operations["podcasts/bytag"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/bymedium": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Medium
         * @description This call returns all feeds marked with the specified
         *     [medium](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#medium) tag value.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/podcasts/bymedium?medium=music&pretty
         */
        get: operations["podcasts/bymedium"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/trending": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Trending
         * @description This call returns the podcasts/feeds that in the index that are trending.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/podcasts/trending?pretty
         */
        get: operations["podcasts/trending"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/dead": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Dead
         * @description This call returns all feeds that have been marked dead (`dead` == 1)
         *
         *
         *     Hourly statistics can also be access at https://public.podcastindex.org/podcastindex_dead_feeds.csv
         *     For details, see [Dead Feeds](#get-/static/public/podcastindex_dead_feeds.csv).
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/podcasts/dead?pretty
         */
        get: operations["podcasts/dead"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/podcasts/batch/byguid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Batch By Feed GUID
         * @description This call returns everything we know about the feed from the feed's GUID provided in JSON array in the body of the request.
         *
         *
         *     The GUID is a unique, global identifier for the podcast. See the namespace spec for
         *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
         */
        post: operations["podcasts/batch/byguid"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/byfeedid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed ID
         * @description This call returns all the episodes we know about for this feed from the PodcastIndex ID.
         *     Episodes are in reverse chronological order.
         *
         *
         *     When using the `enclosure` parameter, only the episode matching the URL is returned.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/episodes/byfeedid?id=75075&pretty
         *       - https://api.podcastindex.org/api/1.0/episodes/byfeedid?id=41504,920666&pretty
         *       - https://api.podcastindex.org/api/1.0/episodes/byfeedid?id=75075&newest&pretty
         *       - https://api.podcastindex.org/api/1.0/episodes/byfeedid?id=41504,920666&newest&pretty
         *       - Includes `persons`: https://api.podcastindex.org/api/1.0/episodes/byfeedid?id=169991&pretty
         *       - Includes `value`: https://api.podcastindex.org/api/1.0/episodes/byfeedid?id=4058673&pretty
         *       - Using `enclosure`: https://api.podcastindex.org/api/1.0/episodes/byfeedid?id=41504&enclosure=https://op3.dev/e/mp3s.nashownotes.com/NA-1551-2023-04-30-Final.mp3&pretty
         */
        get: operations["episodes/byfeedid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/byfeedurl": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed URL
         * @description This call returns all the episodes we know about for this feed from the feed URL.
         *     Episodes are in reverse chronological order.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/episodes/byfeedurl?url=https://feeds.theincomparable.com/batmanuniversity&pretty
         *       - Includes `persons`: https://api.podcastindex.org/api/1.0/episodes/byfeedurl?url=https://engineered.network/pragmatic/feed/index.xml&pretty
         *       - Includes `value`: https://api.podcastindex.org/api/1.0/episodes/byfeedurl?url=https://closing-the-loop.github.io/feed.xml&pretty
         */
        get: operations["episodes/byfeedurl"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/bypodcastguid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Podcast GUID
         * @description This call returns all the episodes we know about for this feed from the [Podcast GUID](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid).
         *     Episodes are in reverse chronological order.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/episodes/bypodcastguid?guid=856cd618-7f34-57ea-9b84-3600f1f65e7f&pretty
         */
        get: operations["episodes/bypodcastguid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/byitunesid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By iTunes ID
         * @description This call returns all the episodes we know about for this feed from the iTunes ID.
         *     Episodes are in reverse chronological order.
         *
         *
         *     When using the `enclosure` parameter, only the episode matching the URL is returned.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/episodes/byitunesid?id=1441923632&pretty
         *       - Using `enclosure`: https://api.podcastindex.org/api/1.0/episodes/byitunesid?id=269169796&enclosure=https://op3.dev/e/mp3s.nashownotes.com/NA-1551-2023-04-30-Final.mp3&pretty
         */
        get: operations["episodes/byitunesid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/byid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By ID
         * @description Get all the metadata for a single episode by passing its id.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/episodes/byid?id=16795090&pretty
         */
        get: operations["episodes/byid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/byguid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By GUID
         * @description Get all the metadata for a single episode by passing its guid and the feed id or URL.
         *
         *
         *     The `feedid`, `feedurl`, or `podcastguid` is required.
         *
         *
         *     Examples:
         *
         *       - Search using Podcast Index feed ID: https://api.podcastindex.org/api/1.0/episodes/byguid?guid=PC2084&feedid=920666&pretty
         *       - Search using feed URL: https://api.podcastindex.org/api/1.0/episodes/byguid?guid=PC2084&feedurl=http://mp3s.nashownotes.com/pc20rss.xml&pretty
         */
        get: operations["episodes/byguid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/live": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Live
         * @description Get all episodes that have been found in the [podcast:liveitem](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#live-item) from the feeds.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/episodes/live?pretty
         */
        get: operations["episodes/live"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/episodes/random": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Random
         * @description This call returns a random batch of episodes, in no specific order.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/episodes/random?notcat=News,Religion&lang=en,es&pretty
         *       - https://api.podcastindex.org/api/1.0/episodes/random?max=2&pretty
         */
        get: operations["episodes/random"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recent/episodes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Episodes
         * @description This call returns the most recent `max` number of episodes globally across the whole index,
         *     in reverse chronological order.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/recent/episodes?max=7&pretty
         */
        get: operations["recent/episodes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recent/feeds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Feeds
         * @description This call returns the most recent `max` feeds, in reverse chronological order.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/recent/feeds?pretty
         *       - https://api.podcastindex.org/api/1.0/recent/feeds?max=20&cat=102,health&lang=de,ja&pretty
         */
        get: operations["recent/feeds"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recent/newfeeds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * New Feeds
         * @description This call returns every new feed added to the index over the past 24 hours in reverse chronological order.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/recent/newfeeds?pretty
         *       - https://api.podcastindex.org/api/1.0/recent/newfeeds?pretty&since=1613805000
         *       - https://api.podcastindex.org/api/1.0/recent/newfeeds?feedid=2653471&pretty
         *       - https://api.podcastindex.org/api/1.0/recent/newfeeds?feedid=2653471&desc&pretty
         */
        get: operations["recent/newfeeds"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recent/newvaluefeeds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * New Value Feeds
         * @description This call returns feeds that have added a `value` tag in reverse chronological order.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/recent/newvaluefeeds?pretty
         */
        get: operations["recent/newvaluefeeds"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recent/data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Recent Data
         * @description This call returns every new feed and episode added to the index over the past 24 hours in reverse chronological order.
         *
         *
         *     This is similar to `/recent/feeds` but uses the date the feed was found by the index rather than the feed's
         *     internal timestamp.
         *
         *
         *     Similar data can also be accessed using object storage root url https://tracking.podcastindex.org/current
         *     For details, see [Current](#get-/static/tracking/current).
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/recent/data?pretty
         *       - https://api.podcastindex.org/api/1.0/recent/data?pretty&max=10
         *       - https://api.podcastindex.org/api/1.0/recent/data?pretty&max=10&since=1671164867
         */
        get: operations["recent/data"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recent/soundbites": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Soundbites
         * @description This call returns the most recent `max` soundbites that the index has discovered.
         *
         *
         *     A soundbite consists of an enclosure url, a start time and a duration.
         *     It is documented in the [podcast namespace](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#soundbite).
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/recent/soundbites?pretty
         */
        get: operations["recent/soundbites"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/value/byfeedid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed ID
         * @description This call returns the information for supporting the podcast via one of the "Value for Value" methods from the
         *     PodcastIndex ID.
         *
         *
         *     Additionally, the value block data can be accessed using static JSON files (updated every 15 minutes).
         *
         *       - Feeds: https://tracking.podcastindex.org/feedValueBlocks.json
         *       - Episodes: https://tracking.podcastindex.org/episodeValueBlocks.json
         *
         *
         *     Note: No API key needed for this endpoint.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/value/byfeedid?id=920666&pretty
         *       - https://api.podcastindex.org/api/1.0/value/byfeedid?id=779873&pretty
         */
        get: operations["value/byfeedid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/value/byfeedurl": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed URL
         * @description This call returns the information for supporting the podcast via one of the "Value for Value" methods from feed URL.
         *
         *
         *     Additionally, the value block data can be accessed using static JSON files (updated every 15 minutes).
         *
         *       - Feeds: https://tracking.podcastindex.org/feedValueBlocks.json
         *       - Episodes: https://tracking.podcastindex.org/episodeValueBlocks.json
         *
         *
         *     Note: No API key needed for this endpoint.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/value/byfeedurl?url=https://mp3s.nashownotes.com/pc20rss.xml&pretty
         *       - https://api.podcastindex.org/api/1.0/value/byfeedurl?url=https://lespoesiesdheloise.fr/@heloise/feed.xml&pretty
         */
        get: operations["value/byfeedurl"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/value/bypodcastguid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed GUID
         * @description This call returns the information for supporting the podcast via one of the "Value for Value" methods from podcast GUID.
         *
         *
         *     Note: No API key needed for this endpoint.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/value/bypodcastguid?guid=917393e3-1b1e-5cef-ace4-edaa54e1f810&pretty
         */
        get: operations["value/bypodcastguid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/value/byepisodeguid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Episode GUID
         * @description This call returns the information for supporting the podcast episode via one of the "Value for Value" methods from
         *     podcast GUID and the episode GUID.
         *
         *
         *     The `podcastguid` is the GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier
         *     for the podcast. See the namespace spec for
         *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
         *
         *
         *     The `episodeguid` is the unique guid specified for the `<item>` in the feed but may not be globally unique.
         *
         *
         *     Note: No API key needed for this endpoint.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/value/byepisodeguid?podcastguid=917393e3-1b1e-5cef-ace4-edaa54e1f810&episodeguid=PC20143&pretty
         *       - https://api.podcastindex.org/api/1.0/value/byepisodeguid?podcastguid=c73b1a23-1c28-5edb-94c3-10d1745d0877&episodeguid=bdea6759-a7b6-4c0d-9d1e-acca3133f4a9&pretty
         */
        get: operations["value/byepisodeguid"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/value/batch/byepisodeguid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Batch By Episode GUID
         * @description This call returns the information for supporting the podcast episode via one of the "Value for Value" methods from
         *     a JSON object containing one or more podcast GUID and one or more episode GUID for the podcast.
         *
         *
         *     The JSON object key shall be the `podcastguid` from the `podcast:guid` tag in the feed.
         *     This value is a unique, global identifier for the podcast. See the namespace spec for
         *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
         *
         *
         *     The value of the `podcastguid` shall be an array of `episodeguid` values.
         *     This is the unique guid specified for the `<item>` in the feed but may not be globally unique.
         *
         *
         *     Note: No API key needed for this endpoint.
         */
        post: operations["value/batch/byepisodeguid"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/stats/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Current
         * @description Return the most recent index statistics.
         *
         *
         *     Hourly statistics can also be access at https://stats.podcastindex.org/hourly_counts.json
         *     For details, see [Stats Hourly Counts](#get-/static/stats/hourly_counts.json).
         *
         *
         *     Daily statistics can also be access at https://stats.podcastindex.org/daily_counts.json.
         *     For details, see [Stats Daily Counts](#get-/static/stats/daily_counts.json).
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/stats/current?pretty
         */
        get: operations["stats/current"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/categories/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List
         * @description Return all the possible categories supported by the index.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/categories/list?pretty
         */
        get: operations["categories/list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/hub/pubnotify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Pub Notify
         * @description Notify the index that a feed has changed
         *
         *
         *     Note: No API key needed for this endpoint.
         *
         *
         *     Examples:
         *
         *       - https://api.podcastindex.org/api/1.0/hub/pubnotify?id=920666&pretty
         *       - https://api.podcastindex.org/api/1.0/hub/pubnotify?url=https://feeds.theincomparable.com/batmanuniversity&pretty
         */
        get: operations["hub/pubnotify"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/add/byfeedurl": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By Feed URL
         * @description This call adds a podcast to the index using its feed url. If a feed already exists, you will get its existing Feed ID returned.
         *
         *
         *     **NOTE**: this endpoint requires an API Key with the **write** permission.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/add/byfeedurl?url=https://feeds.theincomparable.com/batmanuniversity&pretty
         */
        get: operations["add/byfeedurl:get"];
        put?: never;
        /**
         * By Feed URL
         * @description This call adds a podcast to the index using its feed url. If a feed already exists, you will get its existing Feed ID returned.
         *
         *
         *     **NOTE**: this endpoint requires an API Key with the **write** permission.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/add/byfeedurl?url=https://feeds.theincomparable.com/batmanuniversity&pretty
         */
        post: operations["add/byfeedurl:post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/add/byitunesid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * By iTunes ID
         * @description This call adds a podcast to the index using its iTunes ID. If a feed already exists, it will be noted in the response.
         *
         *
         *     **NOTE**: this endpoint requires an API Key with the **write** permission.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/add/byitunesid?id=1441923632&pretty
         */
        get: operations["add/byitunesid:get"];
        put?: never;
        /**
         * By iTunes ID
         * @description This call adds a podcast to the index using its iTunes ID. If a feed already exists, it will be noted in the response.
         *
         *
         *     **NOTE**: this endpoint requires an API Key with the **write** permission.
         *
         *
         *     Example: https://api.podcastindex.org/api/1.0/add/byitunesid?id=1441923632&pretty
         */
        post: operations["add/byitunesid:post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** @example 1 */
        resultCount: number;
        /** @example Tony Sindelar */
        author: string;
        /** @example https://www.theincomparable.com/imgs/logos/logo-batmanuniversity-3x.jpg */
        artworkUrl: string;
        /** @example Batman University */
        title_feed_censored: string;
        /** @example 0 */
        price: number;
        /** @example 1441923632 */
        collectionId: number;
        /** @example Batman University */
        title_feed: string;
        /** @example https://podcasts.apple.com/us/podcast/*\/id1441923632?uo=4 */
        view_url: string;
        /**
         * Format: URL
         * @example https://feeds.theincomparable.com/batmanuniversity
         */
        url_feed: string;
        itunes_results: {
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            artistName?: components["schemas"]["author"];
            /**
             * @description A URL for the artwork associated with the returned media type.
             *
             *
             *     Note: Apple returns the image sized to value in the field name but the PodcastIndex returns the original image
             *     specified in the feed.
             */
            artworkUrl100?: components["schemas"]["artworkUrl"];
            /**
             * @description A URL for the artwork associated with the returned media type.
             *
             *
             *     Note: Apple returns the image sized to value in the field name but the PodcastIndex returns the original image
             *     specified in the feed.
             */
            artworkUrl30?: components["schemas"]["artworkUrl"];
            /**
             * @description A URL for the artwork associated with the returned media type.
             *
             *
             *     Note: Apple returns the image sized to value in the field name but the PodcastIndex returns the original image
             *     specified in the feed.
             */
            artworkUrl60?: components["schemas"]["artworkUrl"];
            /**
             * @description A URL for the artwork associated with the returned media type.
             *
             *
             *     Note: Apple returns the image sized to value in the field name but the PodcastIndex returns the original image
             *     specified in the feed.
             */
            artworkUrl600?: components["schemas"]["artworkUrl"];
            /**
             * @description The name of the feed.
             *
             *
             *     Note: Apple censors the name but PodcastIndex does not.
             */
            collectionCensoredName?: components["schemas"]["title_feed_censored"];
            /**
             * @description Indicates if the feed is marked explicit.
             * @example cleaned
             * @enum {string}
             */
            collectionExplicitness?: "explicit" | "cleaned";
            /** @description Price of content. Will always return 0. */
            collectionHdPrice?: components["schemas"]["price"];
            /** @description The iTunes Feed ID */
            collectionId?: components["schemas"]["collectionId"];
            /** @description Name of the feed */
            collectionName?: components["schemas"]["title_feed"];
            /** @description Price of content. Will always return 0. */
            collectionPrice?: components["schemas"]["price"];
            /** @description The URL for viewing the feed on the Apple website. */
            collectionViewUrl?: components["schemas"]["view_url"];
            /**
             * @description Indicates if the feed is explicit or clean.
             * @example Clean
             * @enum {string}
             */
            contentAdvisoryRating?: "Clean" | "Explicit";
            /**
             * @description The country the feed is from.
             *
             *
             *     Note: Right now, always returns "USA"
             * @example USA
             */
            country?: string;
            /**
             * @description Currency `*Price` value is in.
             *
             *
             *     Note: will always return "USD"
             * @example USD
             */
            currency?: string;
            /** @description Current feed URL */
            feedUrl?: components["schemas"]["url_feed"];
            /**
             * @description List of ids representing the names in the `genres`.
             *
             *
             *     Values are determined by the IDs used in the url of genres on https://podcasts.apple.com/us/genre/podcasts/id26
             * @example [
             *       1309,
             *       26
             *     ]
             */
            genreIds?: number[];
            /**
             * @description List of genre names.
             * @example [
             *       "TV & Film",
             *       "Podcats"
             *     ]
             */
            genres?: string[];
            /**
             * @description The kind of content returned by the search request.
             *
             *
             *     Note: will always return "podcast"
             * @example podcast
             */
            kind?: string;
            /**
             * @description The primary genre name.
             * @example
             */
            primaryGenreName?: string;
            /**
             * @description Date and time of request
             * @example 2022-10-03T02:17:03-0500
             */
            releaseDate?: string;
            /**
             * @description The name of the feed.
             *
             *
             *     Note: Apple censors the name but PodcastIndex does not.
             */
            trackCensoredName?: components["schemas"]["title_feed_censored"];
            /**
             * @description Number of episodes in feed
             * @example 12
             */
            trackCount?: number;
            /**
             * @description Indicates if the episode is marked explicit.
             * @example cleaned
             * @enum {string}
             */
            trackExplicitness?: "explicit" | "cleaned";
            /** @description Price of content. Will always return 0. */
            trackHdPrice?: components["schemas"]["price"];
            /** @description Price of content. Will always return 0. */
            trackHdRentalPrice?: components["schemas"]["price"];
            /** @description The iTunes Feed ID */
            trackId?: components["schemas"]["collectionId"];
            /** @description Name of the feed */
            trackName?: components["schemas"]["title_feed"];
            /** @description Price of content. Will always return 0. */
            trackPrice?: components["schemas"]["price"];
            /** @description Price of content. Will always return 0. */
            trackRentalPrice?: components["schemas"]["price"];
            /** @description The URL for viewing the feed on the Apple website. */
            trackViewUrl?: components["schemas"]["view_url"];
            /**
             * @description The name of the object returned by the search request.
             *
             *
             *     Note: will always return "track"
             * @example track
             */
            wrapperType?: string;
        };
        itunes_replacement_results: components["schemas"]["itunes_results"][];
        /**
         * @example true
         * @enum {string}
         */
        status: "true" | "false";
        /** @example Found matching feed */
        description_response: string;
        /** @example 75075 */
        id_feed: number;
        /** @example 9b024349-ccf0-5f69-a609-6b82873eab3c */
        podcastguid: string;
        /**
         * Format: URL
         * @example https://feeds.theincomparable.com/batmanuniversity
         */
        originalUrl: string;
        /**
         * Format: URL
         * @example https://www.theincomparable.com/batmanuniversity/
         */
        link_feed: string;
        /** @example Batman University is a seasonal podcast about you know who. It began with an analysis of episodes of “Batman: The Animated Series” but has now expanded to cover other series, movies, and media. Your professor is Tony Sindelar. */
        description_feed: string;
        /** @example The Incomparable */
        ownerName: string;
        /**
         * Format: URL
         * @example https://www.theincomparable.com/imgs/logos/logo-batmanuniversity-3x.jpg?cache-buster=2019-06-11
         */
        image_feed: string;
        /**
         * Format: URL
         * @example https://www.theincomparable.com/imgs/logos/logo-batmanuniversity-3x.jpg?cache-buster=2019-06-11
         */
        artwork: string;
        /**
         * Format: Unix Epoch
         * @example 1613394044
         */
        lastUpdateTime: number;
        /**
         * Format: Unix Epoch
         * @example 1613394034
         */
        lastCrawlTime: number;
        /**
         * Format: Unix Epoch
         * @example 1613394045
         */
        lastParseTime: number;
        /**
         * Format: Unix Epoch
         * @example 1613394034
         */
        lastGoodHttpStatusTime: number;
        /** @example 200 */
        lastHttpStatus: number;
        /** @example application/rss+xml */
        contentType: string;
        /** @example 1441923632 */
        itunesId_feed: number | null;
        /** @example my podcast host */
        generator: string;
        /** @example en-us */
        language: string;
        /** @example false */
        explicit_feed: boolean;
        /**
         * @example 0
         * @enum {integer}
         */
        type: 0 | 1;
        /** @example music */
        medium_feed: string;
        /** @example 0 */
        dead: number;
        /** @example 19 */
        episodeCount: number;
        /** @example 0 */
        crawlErrors: number;
        /** @example 0 */
        parseErrors: number;
        /**
         * @example {
         *       "104": "Tv",
         *       "105": "Film",
         *       "107": "Reviews"
         *     }
         */
        categories: Record<string, never>;
        /**
         * @example 0
         * @enum {integer}
         */
        locked: 0 | 1;
        /** @example 3969216649 */
        imageUrlHash: number;
        /**
         * Format: Unix Epoch
         * @example 1546399813
         */
        newestItemPublishTime: number;
        feed_search: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /**
             * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *
             *
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            podcastGuid?: components["schemas"]["podcastguid"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description The URL of the feed, before it changed to the current `url` value. */
            originalUrl?: components["schemas"]["originalUrl"];
            /** @description The channel-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The channel-level description
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            author?: components["schemas"]["author"];
            /**
             * @description The channel-level owner:name element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            ownerName?: components["schemas"]["ownerName"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /**
             * @description The seemingly best artwork we can find for the feed.
             *
             *     Might be the same as `image` in most instances.
             */
            artwork?: components["schemas"]["artwork"];
            /**
             * @description The channel-level pubDate for the feed, if it’s sane.
             *
             *     If not, this is a heuristic value, arrived at by analyzing other parts of the feed, like item-level pubDates.
             */
            lastUpdateTime?: components["schemas"]["lastUpdateTime"];
            /** @description The last time we attempted to pull this feed from its url. */
            lastCrawlTime?: components["schemas"]["lastCrawlTime"];
            /** @description The last time we tried to parse the downloaded feed content. */
            lastParseTime?: components["schemas"]["lastParseTime"];
            /** @description Timestamp of the last time we got a "good", meaning non-4xx/non-5xx, status code when pulling this feed from its url. */
            lastGoodHttpStatusTime?: components["schemas"]["lastGoodHttpStatusTime"];
            /**
             * @description The last http status code we got when pulling this feed from its url.
             *
             *
             *     You will see some made up status codes sometimes. These are what we use to track state within the feed puller.
             *     These all start with 9xx.
             */
            lastHttpStatus?: components["schemas"]["lastHttpStatus"];
            /** @description The Content-Type header from the last time we pulled this feed from its url. */
            contentType?: components["schemas"]["contentType"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level generator element if there is one. */
            generator?: components["schemas"]["generator"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /** @description Is feed marked as explicit */
            explicit?: components["schemas"]["explicit_feed"];
            /**
             * @description Type of source feed where:
             *
             *       - 0: RSS
             *       - 1: Atom
             */
            type?: components["schemas"]["type"];
            /**
             * @description The value of the `podcast:medium` attribute for the feed.
             *
             *
             *     See the [medium](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#medium) description in the Podcast Namespace for more information.
             */
            medium?: components["schemas"]["medium_feed"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            dead?: components["schemas"]["dead"];
            /** @description Number of episodes for this feed known to the index. */
            episodeCount?: components["schemas"]["episodeCount"];
            /**
             * @description The number of errors we’ve encountered trying to pull a copy of the feed.
             *     Errors are things like a 500 or 404 response, a server timeout, bad encoding, etc.
             */
            crawlErrors?: components["schemas"]["crawlErrors"];
            /**
             * @description The number of errors we’ve encountered trying to parse the feed content.
             *     Errors here are things like not well-formed xml, bad character encoding, etc.
             *
             *
             *     We fix many of these types of issues on the fly when parsing.
             *     We only increment the errors count when we can’t fix it.
             */
            parseErrors?: components["schemas"]["parseErrors"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
            /**
             * @description Tell other podcast platforms whether they are allowed to import this feed.
             *     A value of 1 means that any attempt to import this feed into a new platform should be rejected.
             *
             *     Contains the value of the feed's channel-level `podcast:locked` tag where:
             *
             *       - 0: 'no'
             *       - 1: 'yes'
             */
            locked?: components["schemas"]["locked"];
            /** @description A CRC32 hash of the `image` URL with the protocol (`http://`, `https://`) removed. 64bit integer. */
            imageUrlHash?: components["schemas"]["imageUrlHash"];
            /**
             * @description The time the most recent episode in the feed was published.
             *
             *
             *     Note: some endpoints use `newestItemPubdate` while others use `newestItemPublishTime`.
             *     They return the same information. See https://github.com/Podcastindex-org/api/issues/3 to track when the property name is updated.
             */
            newestItemPubdate?: components["schemas"]["newestItemPublishTime"];
        };
        feeds: components["schemas"]["feed_search"][];
        /** @example 1 */
        count: number;
        /** @example batman university */
        query_search: string;
        /** @example 16795088 */
        id_episode: number;
        /** @example Gotham */
        title_episode: string;
        /** @example Batman University is back in session! James Thomson and Nathan Alderman join Tony for a discussion of Fox’s “Gotham.” Tune in to hear our thoughts on how a half-baked comic book show was reborn into an unmissable train wreck. */
        description_episode: string;
        /** @example incomparable/batman/19 */
        guid: string;
        /**
         * Format: Unix Epoch
         * @example 1546399813
         */
        datePublished: number;
        /**
         * Format: Unix Epoch
         * @example 1598369047
         */
        dateCrawled: number;
        /**
         * Format: URL
         * @example https://www.theincomparable.com/podcast/batmanuniversity302.mp3
         */
        enclosureUrl: string;
        /** @example audio/mp3 */
        enclosureType: string;
        /**
         * Format: bytes
         * @example 26385472
         */
        enclosureLength: number;
        /**
         * Format: seconds
         * @example 54
         */
        duration: number | null;
        /**
         * @example 0
         * @enum {integer}
         */
        explicit_episode: 0 | 1;
        /** @example 19 */
        episode_number: number | null;
        /**
         * @example full
         * @enum {string|null}
         */
        episodeType: "full" | "trailer" | "bonus" | null;
        /** @example 3 */
        season: number | null;
        /**
         * Format: URL
         * @example https://www.theincomparable.com/imgs/logos/logo-batmanuniversity-3x.jpg?cache-buster=2019-06-11
         */
        image_episode: string;
        /**
         * Format: URL
         * @example https://studio.hypercatcher.com/chapters/podcast/http:feed.nashownotes.comrss.xml/episode/http:1322.noagendanotes.com
         */
        chaptersUrl: string | null;
        /**
         * Format: URL
         * @example https://mp3s.nashownotes.com/NA-1322-Captions.srt
         */
        transcriptUrl: string | null;
        /**
         * @description This tag is used to link to a transcript or closed captions file. Multiple tags can be present for multiple transcript formats.
         *
         *     Detailed file format information and example files are [here](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/tags/transcript.md).
         */
        transcript: {
            /**
             * Format: URL
             * @description URL of the podcast transcript.
             * @example https://mp3s.nashownotes.com/NA-1385-Captions.srt
             */
            url?: string;
            /**
             * @description Mime type of the file such as `text/plain`, `text/html`, `application/srt`, `text/vtt`, `application/json`
             * @example application/srt
             * @enum {string}
             */
            type?: "application/json" | "application/srt" | "text/html" | "text/plain" | "text/srt" | "text/vtt";
        };
        transcripts: components["schemas"]["transcript"][] | null;
        item_search_byperson: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_episode"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_episode"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /** @description The estimated length of the item specified by the `enclosureUrl` in seconds. Will be null for `liveItem`. */
            duration?: components["schemas"]["duration"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description Episode number */
            episode?: components["schemas"]["episode_number"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description Season number. May be null for `liveItem`. */
            season?: components["schemas"]["season"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /** @description Current feed URL */
            feedUrl?: components["schemas"]["url_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            feedAuthor?: components["schemas"]["author"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /** @description Link to the JSON file containing the episode chapters */
            chaptersUrl?: components["schemas"]["chaptersUrl"];
            /**
             * @description Link to the file containing the episode transcript
             *
             *
             *     Note: in most use cases, the `transcripts` value should be used instead
             */
            transcriptUrl?: components["schemas"]["transcriptUrl"];
            /** @description List of transcripts for the episode. May not be reported. */
            transcripts?: components["schemas"]["transcripts"];
        };
        items_byperson: components["schemas"]["item_search_byperson"][];
        /** @example 920666 */
        id_query: string;
        query_id: {
            /** @description Value passed to request in the `id` field */
            id?: components["schemas"]["id_query"];
        };
        /** @example episodic */
        itunesType: string;
        /** @example ad651c60eaaf3344595c0dd0bd787993 */
        chash: string;
        /**
         * @example lightning
         * @enum {string}
         */
        type_v4v: "lightning" | "hive" | "webmonetization";
        /** @example keysend */
        method_v4v: string;
        /** @example 0.00000020000 */
        suggested_v4v: string | null;
        model_v4v: {
            /** @description Payment type */
            type?: components["schemas"]["type_v4v"];
            /** @description Method for sending payment */
            method?: components["schemas"]["method_v4v"];
            /** @description Suggested amount per second of playback to send. Unit is specific to the `type`. */
            suggested?: components["schemas"]["suggested_v4v"];
        };
        /** @example podcaster */
        name_destination: string;
        /** @example 03ae9f91a0cb8ff43840e3c322c4c61f019d8c1c3cea15a25cfc425ac605e61a4a */
        address_destination: string;
        /**
         * @example node
         * @enum {string}
         */
        type_destination: "node";
        /** @example 99 */
        split_destination: number;
        /** @example true */
        fee_destination: boolean | null;
        /** @example 112111100 */
        customKey: string | null;
        /** @example wal_ZmqFg13NB31oek */
        customValue: string | null;
        /** @description Destination for "Value for Value" payment. */
        destination_v4v: {
            /** @description Name for the destination */
            name?: components["schemas"]["name_destination"];
            /** @description Address of node to receive payment */
            address?: components["schemas"]["address_destination"];
            /** @description Type of destination */
            type?: components["schemas"]["type_destination"];
            /** @description Share of payment the destination should receive */
            split?: components["schemas"]["split_destination"];
            /** @description Indicates if destination is included due to a fee being charged. May not be reported. */
            fee?: components["schemas"]["fee_destination"];
            /**
             * @description The name of a custom record key to send along with the payment. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#value)
             *     and [value specification](https://github.com/Podcastindex-org/podcast-namespace/blob/main/value/value.md)
             *     for more information.
             */
            customKey?: components["schemas"]["customKey"];
            /**
             * @description A custom value to pass along with the payment. This is considered the value that belongs to the customKey. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#value)
             *     and [value specification](https://github.com/Podcastindex-org/podcast-namespace/blob/main/value/value.md)
             *     for more information.
             */
            customValue?: components["schemas"]["customValue"];
        };
        destinations_v4v: components["schemas"]["destination_v4v"][];
        value: {
            /** @description Description of the method for providing "Value for Value" payments */
            model?: components["schemas"]["model_v4v"];
            /** @description List of destinations where "Value for Value" payments should be sent. */
            destinations?: components["schemas"]["destinations_v4v"];
        } | null;
        /**
         * Format: URL
         * @example https://patreon.com/johnchidgey
         */
        url_funding: string | null;
        /** @example Pragmatic on Patreon */
        message: string;
        funding: {
            /**
             * @description URL to site to fund the podcast
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#funding) for more information.
             */
            url?: components["schemas"]["url_funding"];
            /**
             * @description Description of `url`
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#funding) for more information.
             */
            message?: components["schemas"]["message"];
        } | null;
        feed_podcast: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /**
             * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *
             *
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            podcastGuid?: components["schemas"]["podcastguid"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description The URL of the feed, before it changed to the current `url` value. */
            originalUrl?: components["schemas"]["originalUrl"];
            /** @description The channel-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The channel-level description
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            author?: components["schemas"]["author"];
            /**
             * @description The channel-level owner:name element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            ownerName?: components["schemas"]["ownerName"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /**
             * @description The seemingly best artwork we can find for the feed.
             *
             *     Might be the same as `image` in most instances.
             */
            artwork?: components["schemas"]["artwork"];
            /**
             * @description The channel-level pubDate for the feed, if it’s sane.
             *
             *     If not, this is a heuristic value, arrived at by analyzing other parts of the feed, like item-level pubDates.
             */
            lastUpdateTime?: components["schemas"]["lastUpdateTime"];
            /** @description The last time we attempted to pull this feed from its url. */
            lastCrawlTime?: components["schemas"]["lastCrawlTime"];
            /** @description The last time we tried to parse the downloaded feed content. */
            lastParseTime?: components["schemas"]["lastParseTime"];
            /** @description Timestamp of the last time we got a "good", meaning non-4xx/non-5xx, status code when pulling this feed from its url. */
            lastGoodHttpStatusTime?: components["schemas"]["lastGoodHttpStatusTime"];
            /**
             * @description The last http status code we got when pulling this feed from its url.
             *
             *
             *     You will see some made up status codes sometimes. These are what we use to track state within the feed puller.
             *     These all start with 9xx.
             */
            lastHttpStatus?: components["schemas"]["lastHttpStatus"];
            /** @description The Content-Type header from the last time we pulled this feed from its url. */
            contentType?: components["schemas"]["contentType"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /** @description The type as specified by the `itunes:type` in the feed XML. */
            itunesType?: components["schemas"]["itunesType"];
            /** @description The channel-level generator element if there is one. */
            generator?: components["schemas"]["generator"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /** @description Is feed marked as explicit */
            explicit?: components["schemas"]["explicit_feed"];
            /**
             * @description Type of source feed where:
             *
             *       - 0: RSS
             *       - 1: Atom
             */
            type?: components["schemas"]["type"];
            /**
             * @description The value of the `podcast:medium` attribute for the feed.
             *
             *
             *     See the [medium](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#medium) description in the Podcast Namespace for more information.
             */
            medium?: components["schemas"]["medium_feed"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            dead?: components["schemas"]["dead"];
            /**
             * @description The md5 hash of the following feed items in hex format.
             *
             *       - `title`
             *       - `link`
             *       - `feedLanguage`
             *       - `generator`
             *       - `author`
             *       - `ownerName`
             *       - `ownerEmail` (note: not exposed via the API)
             *
             *     Pseudo-code:
             *
             *           chash = md5(title+link+feedLanguage+generator+author+ownerName+ownerEmail)
             */
            chash?: components["schemas"]["chash"];
            /** @description Number of episodes for this feed known to the index. */
            episodeCount?: components["schemas"]["episodeCount"];
            /**
             * @description The number of errors we’ve encountered trying to pull a copy of the feed.
             *     Errors are things like a 500 or 404 response, a server timeout, bad encoding, etc.
             */
            crawlErrors?: components["schemas"]["crawlErrors"];
            /**
             * @description The number of errors we’ve encountered trying to parse the feed content.
             *     Errors here are things like not well-formed xml, bad character encoding, etc.
             *
             *
             *     We fix many of these types of issues on the fly when parsing.
             *     We only increment the errors count when we can’t fix it.
             */
            parseErrors?: components["schemas"]["parseErrors"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
            /**
             * @description Tell other podcast platforms whether they are allowed to import this feed.
             *     A value of 1 means that any attempt to import this feed into a new platform should be rejected.
             *
             *     Contains the value of the feed's channel-level `podcast:locked` tag where:
             *
             *       - 0: 'no'
             *       - 1: 'yes'
             */
            locked?: components["schemas"]["locked"];
            /** @description A CRC32 hash of the `image` URL with the protocol (`http://`, `https://`) removed. 64bit integer. */
            imageUrlHash?: components["schemas"]["imageUrlHash"];
            /**
             * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
             *
             *
             *     Examples:
             *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
             *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
             */
            value?: components["schemas"]["value"];
            /**
             * @description Information for donation/funding the podcast. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#funding) for more information.
             */
            funding?: components["schemas"]["funding"];
        };
        /**
         * Format: URL
         * @example https://feeds.theincomparable.com/batmanuniversity
         */
        url_query: string;
        query_url: {
            /** @description Value passed to request in the `url` field */
            url?: components["schemas"]["url_query"];
        };
        feed_itunes: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /**
             * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *
             *
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            podcastGuid?: components["schemas"]["podcastguid"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description The URL of the feed, before it changed to the current `url` value. */
            originalUrl?: components["schemas"]["originalUrl"];
            /** @description The channel-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The channel-level description
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            author?: components["schemas"]["author"];
            /**
             * @description The channel-level owner:name element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            ownerName?: components["schemas"]["ownerName"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /**
             * @description The seemingly best artwork we can find for the feed.
             *
             *     Might be the same as `image` in most instances.
             */
            artwork?: components["schemas"]["artwork"];
            /**
             * @description The channel-level pubDate for the feed, if it’s sane.
             *
             *     If not, this is a heuristic value, arrived at by analyzing other parts of the feed, like item-level pubDates.
             */
            lastUpdateTime?: components["schemas"]["lastUpdateTime"];
            /** @description The last time we attempted to pull this feed from its url. */
            lastCrawlTime?: components["schemas"]["lastCrawlTime"];
            /** @description The last time we tried to parse the downloaded feed content. */
            lastParseTime?: components["schemas"]["lastParseTime"];
            /** @description Timestamp of the last time we got a "good", meaning non-4xx/non-5xx, status code when pulling this feed from its url. */
            lastGoodHttpStatusTime?: components["schemas"]["lastGoodHttpStatusTime"];
            /**
             * @description The last http status code we got when pulling this feed from its url.
             *
             *
             *     You will see some made up status codes sometimes. These are what we use to track state within the feed puller.
             *     These all start with 9xx.
             */
            lastHttpStatus?: components["schemas"]["lastHttpStatus"];
            /** @description The Content-Type header from the last time we pulled this feed from its url. */
            contentType?: components["schemas"]["contentType"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level generator element if there is one. */
            generator?: components["schemas"]["generator"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /**
             * @description Type of source feed where:
             *
             *       - 0: RSS
             *       - 1: Atom
             */
            type?: components["schemas"]["type"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            dead?: components["schemas"]["dead"];
            /** @description Number of episodes for this feed known to the index. */
            episodeCount?: components["schemas"]["episodeCount"];
            /**
             * @description The number of errors we’ve encountered trying to pull a copy of the feed.
             *     Errors are things like a 500 or 404 response, a server timeout, bad encoding, etc.
             */
            crawlErrors?: components["schemas"]["crawlErrors"];
            /**
             * @description The number of errors we’ve encountered trying to parse the feed content.
             *     Errors here are things like not well-formed xml, bad character encoding, etc.
             *
             *
             *     We fix many of these types of issues on the fly when parsing.
             *     We only increment the errors count when we can’t fix it.
             */
            parseErrors?: components["schemas"]["parseErrors"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
            /**
             * @description Tell other podcast platforms whether they are allowed to import this feed.
             *     A value of 1 means that any attempt to import this feed into a new platform should be rejected.
             *
             *     Contains the value of the feed's channel-level `podcast:locked` tag where:
             *
             *       - 0: 'no'
             *       - 1: 'yes'
             */
            locked?: components["schemas"]["locked"];
            /**
             * @description Information for donation/funding the podcast. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#funding) for more information.
             */
            funding?: components["schemas"]["funding"];
        };
        /** @example 9b024349-ccf0-5f69-a609-6b82873eab3c */
        podcastGuid_query: string;
        /** @example 9b024349-ccf0-5f69-a609-6b82873eab3c */
        id_guid_query: string;
        query_guid: {
            /**
             * @description Value passed to request in the `guid` field
             *
             *
             *     The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            guid?: components["schemas"]["podcastGuid_query"];
            /** @description The Podcast Index feed ID for the feed specified by the `guid` field passed to the request */
            id?: components["schemas"]["id_guid_query"];
        };
        /** @example 1 */
        trendScore: number;
        /**
         * Format: Unix Epoch
         * @example 1598369047
         */
        valueCreatedOn: number;
        feed_bytag: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description The URL of the feed, before it changed to the current `url` value. */
            originalUrl?: components["schemas"]["originalUrl"];
            /** @description The channel-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The channel-level description
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            author?: components["schemas"]["author"];
            /**
             * @description The channel-level owner:name element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            ownerName?: components["schemas"]["ownerName"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /**
             * @description The seemingly best artwork we can find for the feed.
             *
             *     Might be the same as `image` in most instances.
             */
            artwork?: components["schemas"]["artwork"];
            /**
             * @description The channel-level pubDate for the feed, if it’s sane.
             *
             *     If not, this is a heuristic value, arrived at by analyzing other parts of the feed, like item-level pubDates.
             */
            lastUpdateTime?: components["schemas"]["lastUpdateTime"];
            /** @description The last time we attempted to pull this feed from its url. */
            lastCrawlTime?: components["schemas"]["lastCrawlTime"];
            /** @description The last time we tried to parse the downloaded feed content. */
            lastParseTime?: components["schemas"]["lastParseTime"];
            /** @description Timestamp of the last time we got a "good", meaning non-4xx/non-5xx, status code when pulling this feed from its url. */
            lastGoodHttpStatusTime?: components["schemas"]["lastGoodHttpStatusTime"];
            /**
             * @description The last http status code we got when pulling this feed from its url.
             *
             *
             *     You will see some made up status codes sometimes. These are what we use to track state within the feed puller.
             *     These all start with 9xx.
             */
            lastHttpStatus?: components["schemas"]["lastHttpStatus"];
            /** @description The Content-Type header from the last time we pulled this feed from its url. */
            contentType?: components["schemas"]["contentType"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level generator element if there is one. */
            generator?: components["schemas"]["generator"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /**
             * @description Type of source feed where:
             *
             *       - 0: RSS
             *       - 1: Atom
             */
            type?: components["schemas"]["type"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            dead?: components["schemas"]["dead"];
            /**
             * @description The number of errors we’ve encountered trying to pull a copy of the feed.
             *     Errors are things like a 500 or 404 response, a server timeout, bad encoding, etc.
             */
            crawlErrors?: components["schemas"]["crawlErrors"];
            /**
             * @description The number of errors we’ve encountered trying to parse the feed content.
             *     Errors here are things like not well-formed xml, bad character encoding, etc.
             *
             *
             *     We fix many of these types of issues on the fly when parsing.
             *     We only increment the errors count when we can’t fix it.
             */
            parseErrors?: components["schemas"]["parseErrors"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
            /**
             * @description Tell other podcast platforms whether they are allowed to import this feed.
             *     A value of 1 means that any attempt to import this feed into a new platform should be rejected.
             *
             *     Contains the value of the feed's channel-level `podcast:locked` tag where:
             *
             *       - 0: 'no'
             *       - 1: 'yes'
             */
            locked?: components["schemas"]["locked"];
            /** @description The ranking for how the podcast is trending in the index */
            popularity?: components["schemas"]["trendScore"];
            /** @description A CRC32 hash of the `image` URL with the protocol (`http://`, `https://`) removed. 64bit integer. */
            imageUrlHash?: components["schemas"]["imageUrlHash"];
            /**
             * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
             *
             *
             *     Examples:
             *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
             *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
             */
            value?: components["schemas"]["value"];
            /**
             * @description Information for donation/funding the podcast. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#funding) for more information.
             */
            funding?: components["schemas"]["funding"];
            /**
             * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *
             *
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            podcastGuid?: components["schemas"]["podcastguid"];
            /** @description The time this feed's `value` data added. Will be 0 if no `value` data. */
            valueCreatedOn?: components["schemas"]["valueCreatedOn"];
        };
        feeds_bytag: components["schemas"]["feed_bytag"][];
        /** @example 13143 */
        total: number;
        /** @example 322043 */
        nextStartAt: number;
        /** @example film */
        medium: string;
        feed_trending: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level description
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            author?: components["schemas"]["author"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /**
             * @description The seemingly best artwork we can find for the feed.
             *
             *     Might be the same as `image` in most instances.
             */
            artwork?: components["schemas"]["artwork"];
            /**
             * @description The time the most recent episode in the feed was published.
             *
             *
             *     Note: some endpoints use `newestItemPubdate` while others use `newestItemPublishTime`.
             *     They return the same information. See https://github.com/Podcastindex-org/api/issues/3 to track when the property name is updated.
             */
            newestItemPublishTime?: components["schemas"]["newestItemPublishTime"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /** @description The ranking for how the podcast is trending in the index */
            trendScore?: components["schemas"]["trendScore"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
        };
        feeds_trending: components["schemas"]["feed_trending"][];
        /** @example 2 */
        max: number | null;
        /**
         * Format: Unix Epoch
         * @example 1613805249
         */
        since: number | null;
        /** @example 75075 */
        duplicateOf: number | null;
        feed_dead: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description The internal PodcastIndex.org Feed ID this feed duplicates. May be null except in `podcasts/dead`. */
            duplicateOf?: components["schemas"]["duplicateOf"];
        };
        feeds_dead: components["schemas"]["feed_dead"][];
        /**
         * @description JSON array of feed GUIDs
         * @example [
         *       "917393e3-1b1e-5cef-ace4-edaa54e1f810",
         *       "c73b1a23-1c28-5edb-94c3-10d1745d0877"
         *     ]
         */
        podcasts_batch_byguid: string[];
        /** @example true */
        allfound: boolean;
        /** @example 4 */
        found: number;
        /** @example 1 */
        inPollingQueue: number | null;
        /**
         * @example 5
         * @enum {integer}
         */
        priority: -1 | 0 | 1 | 2 | 3 | 4 | 5;
        /**
         * Format: Unix Epoch
         * @example 1613394034
         */
        createdOn: number;
        valueBlock: string;
        /** @description Known details of podcast feed */
        feed_podcast_batch: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description The URL of the feed, before it changed to the current `url` value. */
            originalUrl?: components["schemas"]["originalUrl"];
            /** @description The channel-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The channel-level description
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            author?: components["schemas"]["author"];
            /**
             * @description The channel-level owner:name element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            ownerName?: components["schemas"]["ownerName"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /**
             * @description The seemingly best artwork we can find for the feed.
             *
             *     Might be the same as `image` in most instances.
             */
            artwork?: components["schemas"]["artwork"];
            /**
             * @description The channel-level pubDate for the feed, if it’s sane.
             *
             *     If not, this is a heuristic value, arrived at by analyzing other parts of the feed, like item-level pubDates.
             */
            lastUpdateTime?: components["schemas"]["lastUpdateTime"];
            /** @description The last time we attempted to pull this feed from its url. */
            lastCrawlTime?: components["schemas"]["lastCrawlTime"];
            /** @description The last time we tried to parse the downloaded feed content. */
            lastParseTime?: components["schemas"]["lastParseTime"];
            /** @description Indicates if feed is currently scheduled to be polled/checked for new episodes. */
            inPollingQueue?: components["schemas"]["inPollingQueue"];
            /**
             * @description How often the feed is checked for updates and new episodes
             *
             *     A value of -1 means never check. A value of 5 means check the most.
             */
            priority?: components["schemas"]["priority"];
            /** @description Timestamp of the last time we got a "good", meaning non-4xx/non-5xx, status code when pulling this feed from its url. */
            lastGoodHttpStatusTime?: components["schemas"]["lastGoodHttpStatusTime"];
            /**
             * @description The last http status code we got when pulling this feed from its url.
             *
             *
             *     You will see some made up status codes sometimes. These are what we use to track state within the feed puller.
             *     These all start with 9xx.
             */
            lastHttpStatus?: components["schemas"]["lastHttpStatus"];
            /** @description The Content-Type header from the last time we pulled this feed from its url. */
            contentType?: components["schemas"]["contentType"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level generator element if there is one. */
            generator?: components["schemas"]["generator"];
            /** @description The first time the feed was seen by Podcast Index */
            createdOn?: components["schemas"]["createdOn"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /**
             * @description Type of source feed where:
             *
             *       - 0: RSS
             *       - 1: Atom
             */
            type?: components["schemas"]["type"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            dead?: components["schemas"]["dead"];
            /**
             * @description The number of errors we’ve encountered trying to pull a copy of the feed.
             *     Errors are things like a 500 or 404 response, a server timeout, bad encoding, etc.
             */
            crawlErrors?: components["schemas"]["crawlErrors"];
            /**
             * @description The number of errors we’ve encountered trying to parse the feed content.
             *     Errors here are things like not well-formed xml, bad character encoding, etc.
             *
             *
             *     We fix many of these types of issues on the fly when parsing.
             *     We only increment the errors count when we can’t fix it.
             */
            parseErrors?: components["schemas"]["parseErrors"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
            /**
             * @description Tell other podcast platforms whether they are allowed to import this feed.
             *     A value of 1 means that any attempt to import this feed into a new platform should be rejected.
             *
             *     Contains the value of the feed's channel-level `podcast:locked` tag where:
             *
             *       - 0: 'no'
             *       - 1: 'yes'
             */
            locked?: components["schemas"]["locked"];
            /** @description Is feed marked as explicit */
            explicit?: components["schemas"]["explicit_feed"];
            /**
             * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *
             *
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            podcastGuid?: components["schemas"]["podcastguid"];
            /**
             * @description The value of the `podcast:medium` attribute for the feed.
             *
             *
             *     See the [medium](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#medium) description in the Podcast Namespace for more information.
             */
            medium?: components["schemas"]["medium_feed"];
            /** @description Number of episodes for this feed known to the index. */
            episodeCount?: components["schemas"]["episodeCount"];
            /** @description A CRC32 hash of the `image` URL with the protocol (`http://`, `https://`) removed. 64bit integer. */
            imageUrlHash?: components["schemas"]["imageUrlHash"];
            /**
             * @description The time the most recent episode in the feed was published.
             *
             *
             *     Note: some endpoints use `newestItemPubdate` while others use `newestItemPublishTime`.
             *     They return the same information. See https://github.com/Podcastindex-org/api/issues/3 to track when the property name is updated.
             */
            newestItemPubdate?: components["schemas"]["newestItemPublishTime"];
            /**
             * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
             *
             *
             *     Value is a string of JSON data representing the feed value block data.
             *
             *
             *     Examples:
             *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
             *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
             */
            valueBlock?: components["schemas"]["valueBlock"];
        };
        feeds_batch: components["schemas"]["feed_podcast_batch"][];
        /** @example January 01, 2019 9:30pm */
        datePublishedPretty: string;
        /**
         * Format: Unix Epoch
         * @example 1674154800
         */
        startTime_live: number;
        /**
         * Format: Unix Epoch
         * @example 1674167400
         */
        endTime_live: number;
        /**
         * @example live
         * @enum {string}
         */
        status_live: "ended" | "live";
        /** @example  */
        contentLink: string;
        liveitem_podcast: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_feed"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_episode"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /**
             * @description The date and time the episode was published formatted as a human readable string.
             *
             *
             *     Note: uses the PodcastIndex server local time to do conversion.
             */
            datePublishedPretty?: components["schemas"]["datePublishedPretty"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /** @description The time the livestream starts */
            startTime?: components["schemas"]["startTime_live"];
            /** @description The time the livestream ends */
            endTime?: components["schemas"]["endTime_live"];
            /** @description Status of the livestream */
            status?: components["schemas"]["status_live"];
            /** @description Link TODO */
            contentLink?: components["schemas"]["contentLink"];
            /** @description The estimated length of the item specified by the `enclosureUrl` in seconds. Will be null for `liveItem`. */
            duration?: components["schemas"]["duration"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description Episode number */
            episode?: components["schemas"]["episode_number"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description Season number. May be null for `liveItem`. */
            season?: components["schemas"]["season"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            feedDead?: components["schemas"]["dead"];
            /** @description The internal PodcastIndex.org Feed ID this feed duplicates. May be null except in `podcasts/dead`. */
            feedDuplicateOf?: components["schemas"]["duplicateOf"];
            /** @description Link to the JSON file containing the episode chapters */
            chaptersUrl?: components["schemas"]["chaptersUrl"];
            /**
             * @description Link to the file containing the episode transcript
             *
             *
             *     Note: in most use cases, the `transcripts` value should be used instead
             */
            transcriptUrl?: components["schemas"]["transcriptUrl"];
        };
        liveItems_podcast: components["schemas"]["liveitem_podcast"][];
        /**
         * Format: seconds
         * @example 1123
         */
        startTime: number;
        /**
         * Format: seconds
         * @example 40
         */
        duration_soundbite: number;
        /** @example Why the Podcast Namespace Matters */
        title_soundbite: string;
        soundbite: {
            /** @description The time where the soundbite begins in the item specified by the `enclosureUrl` */
            startTime?: components["schemas"]["startTime"];
            /** @description The length to play the item specified by the `enclosureUrl` */
            duration?: components["schemas"]["duration_soundbite"];
            /** @description Name of the soundbite */
            title?: components["schemas"]["title_soundbite"];
        } | null;
        soundbites: components["schemas"]["soundbite"][] | null;
        /** @example 411960 */
        id_person: number;
        /** @example Dave Jones */
        name_person: string;
        /** @example Host */
        role: string;
        /** @example Cast */
        group: string;
        /**
         * Format: URL
         * @example https://engineered.network/img/people/dave-jones.jp
         */
        href: string;
        /**
         * Format: URL
         * @example https://engineered.network/img/people/dave-jones.jp
         */
        img: string;
        person: {
            /** @description The internal PodcastIndex.org person ID. */
            id?: components["schemas"]["id_person"];
            /**
             * @description The name of the person.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            name?: components["schemas"]["name_person"];
            /**
             * @description Used to identify what role the person serves on the show or episode.
             *
             *
             *     Value should be an official role within the Podcast Taxonomy Project
             *     [list](https://github.com/Podcastindex-org/podcast-namespace/blob/main/taxonomy.json).
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            role?: components["schemas"]["role"];
            /**
             * @description The group the person's role is in.
             *
             *
             *     Value should be an official group within the Podcast Taxonomy Project
             *     [list](https://github.com/Podcastindex-org/podcast-namespace/blob/main/taxonomy.json).
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            group?: components["schemas"]["group"];
            /**
             * @description The url to a relevant resource of information about the person, such as a homepage or third-party profile platform.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            href?: components["schemas"]["href"];
            /**
             * @description URL to a picture or avatar of the person.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            img?: components["schemas"]["img"];
        };
        persons: components["schemas"]["person"][] | null;
        /**
         * Format: URL
         * @example https://podcastindex.social/@dave/109762601417741559
         */
        url_socialInteract: string;
        /**
         * @example activitypub
         * @enum {string}
         */
        protocol_socialInteract: "disabled" | "activitypub" | "twitter" | "lightning";
        /** @example @dave */
        accountId_socialInteract: string;
        /**
         * Format: URL
         * @example https://podcastindex.social/users/dave
         */
        accountUrl_socialInteract: string;
        /** @example 0 */
        priority_socialInteract: number;
        socialInteract_item: {
            /** @description The uri/url of the root post comment */
            url?: components["schemas"]["url_socialInteract"];
            /**
             * @description The protocol in use for interacting with the comment root post.
             *
             *
             *     For the most up-to-date list of options, see https://github.com/Podcastindex-org/podcast-namespace/blob/main/socialprotocols.txt
             */
            protocol?: components["schemas"]["protocol_socialInteract"];
            /** @description The account id (on the commenting platform) of the account that created this root post. */
            accountId?: components["schemas"]["accountId_socialInteract"];
            /** @description The public url (on the commenting platform) of the account that created this root post. */
            accountUrl?: components["schemas"]["accountUrl_socialInteract"];
            /** @description When multiple socialInteract tags are present, this integer gives order of priority. A lower number means higher priority. */
            priority?: components["schemas"]["priority_socialInteract"];
        };
        socialInteract: components["schemas"]["socialInteract_item"][] | null;
        item_podcast: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_feed"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_episode"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /**
             * @description The date and time the episode was published formatted as a human readable string.
             *
             *
             *     Note: uses the PodcastIndex server local time to do conversion.
             */
            datePublishedPretty?: components["schemas"]["datePublishedPretty"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /** @description The estimated length of the item specified by the `enclosureUrl` in seconds. Will be null for `liveItem`. */
            duration?: components["schemas"]["duration"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description Episode number */
            episode?: components["schemas"]["episode_number"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description Season number. May be null for `liveItem`. */
            season?: components["schemas"]["season"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description Current feed URL */
            feedUrl?: components["schemas"]["url_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /**
             * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *
             *
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            podcastGuid?: components["schemas"]["podcastguid"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            feedDead?: components["schemas"]["dead"];
            /** @description The internal PodcastIndex.org Feed ID this feed duplicates. May be null except in `podcasts/dead`. */
            feedDuplicateOf?: components["schemas"]["duplicateOf"];
            /** @description Link to the JSON file containing the episode chapters */
            chaptersUrl?: components["schemas"]["chaptersUrl"];
            /**
             * @description Link to the file containing the episode transcript
             *
             *
             *     Note: in most use cases, the `transcripts` value should be used instead
             */
            transcriptUrl?: components["schemas"]["transcriptUrl"];
            /** @description List of transcripts for the episode. May not be reported. */
            transcripts?: components["schemas"]["transcripts"];
            /** @description Soundbite for episode. May not be reported. */
            soundbite?: components["schemas"]["soundbite"];
            /** @description Soundbites for episode. May not be reported. */
            soundbites?: components["schemas"]["soundbites"];
            /**
             * @description List of people with an interest in this episode. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            persons?: components["schemas"]["persons"];
            /**
             * @description List the social interact data found in the podcast feed. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#social-interact) for more information.
             */
            socialInteract?: components["schemas"]["socialInteract"];
            /**
             * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
             *
             *
             *     Examples:
             *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
             *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
             */
            value?: components["schemas"]["value"];
        };
        items_podcast: components["schemas"]["item_podcast"][];
        /**
         * Single ID
         * @description Single ID passed to request
         * @example 75075
         */
        query_podcast_id_single: string;
        /**
         * Multiple IDs
         * @description IDs passed to request
         * @example [
         *       "75075",
         *       "920666"
         *     ]
         */
        query_podcast_id_multiple: string[];
        item_itunesId: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_feed"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_episode"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /**
             * @description The date and time the episode was published formatted as a human readable string.
             *
             *
             *     Note: uses the PodcastIndex server local time to do conversion.
             */
            datePublishedPretty?: components["schemas"]["datePublishedPretty"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /** @description The estimated length of the item specified by the `enclosureUrl` in seconds. Will be null for `liveItem`. */
            duration?: components["schemas"]["duration"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description Episode number */
            episode?: components["schemas"]["episode_number"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description Season number. May be null for `liveItem`. */
            season?: components["schemas"]["season"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /**
             * @description At some point, we give up trying to process a feed and mark it as dead.
             *     This is usually after 1000 errors without a successful pull/parse cycle.
             *     Once the feed is marked dead, we only check it once per month.
             */
            feedDead?: components["schemas"]["dead"];
            /** @description The internal PodcastIndex.org Feed ID this feed duplicates. May be null except in `podcasts/dead`. */
            feedDuplicateOf?: components["schemas"]["duplicateOf"];
            /** @description Link to the JSON file containing the episode chapters */
            chaptersUrl?: components["schemas"]["chaptersUrl"];
            /**
             * @description Link to the file containing the episode transcript
             *
             *
             *     Note: in most use cases, the `transcripts` value should be used instead
             */
            transcriptUrl?: components["schemas"]["transcriptUrl"];
            /** @description List of transcripts for the episode. May not be reported. */
            transcripts?: components["schemas"]["transcripts"];
            /** @description Soundbite for episode. May not be reported. */
            soundbite?: components["schemas"]["soundbite"];
            /** @description Soundbites for episode. May not be reported. */
            soundbites?: components["schemas"]["soundbites"];
            /**
             * @description List of people with an interest in this episode. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            persons?: components["schemas"]["persons"];
            /**
             * @description List the social interact data found in the podcast feed. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#social-interact) for more information.
             */
            socialInteract?: components["schemas"]["socialInteract"];
            /**
             * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
             *
             *
             *     Examples:
             *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
             *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
             */
            value?: components["schemas"]["value"];
        };
        items_itunesId: components["schemas"]["item_itunesId"][];
        /** @example 1639321931 */
        feedImageUrlHash: number;
        episode_object: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_feed"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_episode"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /**
             * @description The date and time the episode was published formatted as a human readable string.
             *
             *
             *     Note: uses the PodcastIndex server local time to do conversion.
             */
            datePublishedPretty?: components["schemas"]["datePublishedPretty"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /** @description The estimated length of the item specified by the `enclosureUrl` in seconds. Will be null for `liveItem`. */
            duration?: components["schemas"]["duration"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description Episode number */
            episode?: components["schemas"]["episode_number"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description Season number. May be null for `liveItem`. */
            season?: components["schemas"]["season"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description A CRC32 hash of the `image` URL with the protocol (`http://`, `https://`) removed. 64bit integer. */
            imageUrlHash?: components["schemas"]["imageUrlHash"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description A CRC32 hash of the `feedImage` URL with the protocol (`http://`, `https://`) removed. */
            feedImageUrlHash?: components["schemas"]["feedImageUrlHash"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /** @description Link to the JSON file containing the episode chapters */
            chaptersUrl?: components["schemas"]["chaptersUrl"];
            /** @description List of transcripts for the episode. May not be reported. */
            transcripts?: components["schemas"]["transcripts"];
            /**
             * @description List of people with an interest in this episode. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#person) for more information.
             */
            persons?: components["schemas"]["persons"];
            /**
             * @description List the social interact data found in the podcast feed. May not be reported.
             *
             *
             *     See the [podcast namespace spec](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#social-interact) for more information.
             */
            socialInteract?: components["schemas"]["socialInteract"];
            /**
             * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
             *
             *
             *     Examples:
             *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
             *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
             */
            value?: components["schemas"]["value"];
            /** @description Soundbite for episode. May not be reported. */
            soundbite?: components["schemas"]["soundbite"];
            /** @description Soundbites for episode. May not be reported. */
            soundbites?: components["schemas"]["soundbites"];
        };
        /** @example 920666 */
        feedid_query: string;
        /** @example http://mp3s.nashownotes.com/pc20rss.xml */
        feedurl_query: string;
        /** @example PC2084 */
        guid_query: string;
        item_podcast_live: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_feed"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /**
             * @description The date and time the episode was published formatted as a human readable string.
             *
             *
             *     Note: uses the PodcastIndex server local time to do conversion.
             */
            datePublishedPretty?: components["schemas"]["datePublishedPretty"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
        };
        items_live: components["schemas"]["item_podcast_live"][];
        item_podcast_random: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_feed"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_episode"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /**
             * @description The date and time the episode was published formatted as a human readable string.
             *
             *
             *     Note: uses the PodcastIndex server local time to do conversion.
             */
            datePublishedPretty?: components["schemas"]["datePublishedPretty"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description Episode number */
            episode?: components["schemas"]["episode_number"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description Season number. May be null for `liveItem`. */
            season?: components["schemas"]["season"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
            /** @description Link to the JSON file containing the episode chapters */
            chaptersUrl?: components["schemas"]["chaptersUrl"];
        };
        episodes_random_array: components["schemas"]["item_podcast_random"][];
        item_podcast_recent: {
            /** @description The internal PodcastIndex.org episode ID. */
            id?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_feed"];
            /** @description The item-level link in the feed */
            link?: components["schemas"]["link_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            description?: components["schemas"]["description_episode"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description The date and time the episode was published */
            datePublished?: components["schemas"]["datePublished"];
            /**
             * @description The date and time the episode was published formatted as a human readable string.
             *
             *
             *     Note: uses the PodcastIndex server local time to do conversion.
             */
            datePublishedPretty?: components["schemas"]["datePublishedPretty"];
            /** @description The time this episode was found in the feed */
            dateCrawled?: components["schemas"]["dateCrawled"];
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            enclosureType?: components["schemas"]["enclosureType"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            enclosureLength?: components["schemas"]["enclosureLength"];
            /**
             * @description Is feed or episode marked as explicit
             *
             *       - 0: not marked explicit
             *       - 1: marked explicit
             */
            explicit?: components["schemas"]["explicit_episode"];
            /** @description Episode number */
            episode?: components["schemas"]["episode_number"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description Season number. May be null for `liveItem`. */
            season?: components["schemas"]["season"];
            /** @description The item-level image for the episode */
            image?: components["schemas"]["image_episode"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
        };
        items_recent: components["schemas"]["item_podcast_recent"][];
        /**
         * Format: Unix Epoch
         * @example 1546399813
         */
        oldestItemPublishTime: number;
        feeds_recent: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /**
             * @description The time the most recent episode in the feed was published.
             *
             *
             *     Note: some endpoints use `newestItemPubdate` while others use `newestItemPublishTime`.
             *     They return the same information. See https://github.com/Podcastindex-org/api/issues/3 to track when the property name is updated.
             */
            newestItemPublishTime?: components["schemas"]["newestItemPublishTime"];
            /** @description The date and time the oldest episode in the feed/index */
            oldestItemPublishTime?: components["schemas"]["oldestItemPublishTime"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
        }[];
        /**
         * Format: Unix Epoch
         * @example 1613786624
         */
        timeAdded: number;
        /**
         * @example confirmed
         * @enum {string}
         */
        status_feed: "unconfirmed" | "confirmed";
        /** @example a652d25b56f3e2f0e069c0cc72145a85 */
        contentHash: string;
        feeds_recent_new: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /** @description The date and time the feed was added to the index */
            timeAdded?: components["schemas"]["timeAdded"];
            /** @description Status of feed after being added to index */
            status?: components["schemas"]["status_feed"];
            /** @description Hash of the entire feed body */
            contentHash?: components["schemas"]["contentHash"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
        }[];
        feeds_recent_value: {
            /** @description The internal PodcastIndex.org Feed ID. */
            id?: components["schemas"]["id_feed"];
            /** @description Current feed URL */
            url?: components["schemas"]["url_feed"];
            /** @description Name of the feed */
            title?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level author element.
             *
             *
             *     Usually iTunes specific, but could be from another namespace if not present.
             */
            author?: components["schemas"]["author"];
            /** @description The channel-level image element. */
            image?: components["schemas"]["image_feed"];
            /**
             * @description The time the most recent episode in the feed was published.
             *
             *
             *     Note: some endpoints use `newestItemPubdate` while others use `newestItemPublishTime`.
             *     They return the same information. See https://github.com/Podcastindex-org/api/issues/3 to track when the property name is updated.
             */
            newestItemPublishTime?: components["schemas"]["newestItemPublishTime"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            itunesId?: components["schemas"]["itunesId_feed"];
            /** @description The ranking for how the podcast is trending in the index */
            trendScore?: components["schemas"]["trendScore"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            language?: components["schemas"]["language"];
            /**
             * @description An array of categories, where the index is the Category ID and the value is the Category Name.
             *
             *
             *     All Category numbers and names are returned by the `categories/list` endpoint.
             */
            categories?: components["schemas"]["categories"];
        }[];
        /** @example 1 */
        feedCount: number;
        /** @example 1 */
        itemCount: number;
        /**
         * Format: Unix Epoch
         * @example 1613805249
         */
        nextSince: number;
        /** @example 12843054496 */
        position: number;
        feeds_data_obj: {
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
            /** @description Current feed URL */
            feedUrl?: components["schemas"]["url_feed"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /**
             * @description The channel-level description
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            feedDescription?: components["schemas"]["description_feed"];
            /** @description The channel-level image element. */
            feedImage?: components["schemas"]["image_feed"];
            /**
             * @description The channel-level language specification of the feed.
             *
             *     Languages accord with the [RSS Language Spec](https://www.rssboard.org/rss-language-codes).
             */
            feedLanguage?: components["schemas"]["language"];
            /** @description The iTunes ID of this feed if there is one, and we know what it is. */
            feedItunesId?: components["schemas"]["itunesId_feed"];
        };
        feeds_data: components["schemas"]["feeds_data_obj"][];
        /**
         * Format: Unix Epoch
         * @example 1613786624
         */
        episodeAdded: number;
        items_data_obj: {
            /** @description The internal PodcastIndex.org episode ID. */
            episodeId?: components["schemas"]["id_episode"];
            /** @description Name of the feed */
            episodeTitle?: components["schemas"]["title_feed"];
            /**
             * @description The item-level description of the episode.
             *
             *
             *     Uses the longer of the possible fields in the feed: `<description>`, `<itunes:summary>` and `<content:encoded>`
             */
            episodeDescription?: components["schemas"]["description_episode"];
            /** @description The item-level image for the episode */
            episodeImage?: components["schemas"]["image_episode"];
            /** @description The date and time the episode was published */
            episodeTimestamp?: components["schemas"]["datePublished"];
            /** @description The time the episode was added to the index */
            episodeAdded?: components["schemas"]["episodeAdded"];
            /** @description URL/link to the episode file */
            episodeEnclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description The length of the item specified by the `enclosureUrl` in bytes */
            episodeEnclosureLength?: components["schemas"]["enclosureLength"];
            /** @description The Content-Type for the item specified by the `enclosureUrl` */
            episodeEnclosureType?: components["schemas"]["enclosureType"];
            /** @description The estimated length of the item specified by the `enclosureUrl` in seconds. Will be null for `liveItem`. */
            episodeDuration?: components["schemas"]["duration"];
            /** @description The type of episode. May be null for `liveItem`. */
            episodeType?: components["schemas"]["episodeType"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
        };
        items_data: components["schemas"]["items_data_obj"][];
        data: {
            /** @description Position in data */
            position?: components["schemas"]["position"];
            /** @description List of recent feed data */
            feeds?: components["schemas"]["feeds_data"];
            /** @description List of recent episode item data */
            items?: components["schemas"]["items_data"];
        };
        items_soundbites: {
            /** @description URL/link to the episode file */
            enclosureUrl?: components["schemas"]["enclosureUrl"];
            /** @description Name of the soundbite */
            title?: components["schemas"]["title_soundbite"];
            /** @description The time where the soundbite begins in the item specified by the `enclosureUrl` */
            startTime?: components["schemas"]["startTime"];
            /** @description The length to play the item specified by the `enclosureUrl` */
            duration?: components["schemas"]["duration_soundbite"];
            /** @description The internal PodcastIndex.org episode ID. */
            episodeId?: components["schemas"]["id_episode"];
            /** @description Name of the episode */
            episodeTitle?: components["schemas"]["title_episode"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /** @description Current feed URL */
            feedUrl?: components["schemas"]["url_feed"];
            /** @description The internal PodcastIndex.org Feed ID. */
            feedId?: components["schemas"]["id_feed"];
        }[];
        /** @example 920666 */
        id_query_guid: number;
        query_guid_id: {
            /** @description The Podcast Index Id of the podcast GUID passed as an argument to the request */
            id?: components["schemas"]["id_query_guid"];
        };
        /** @example 917393e3-1b1e-5cef-ace4-edaa54e1f810 */
        query_podcastguid: string;
        /** @example PC20143 */
        query_episodeguid: string;
        query_byepisodeguid: {
            /** @description The value of the `podcastguid` argument passed to the request. */
            podcastguid?: components["schemas"]["query_podcastguid"];
            /** @description The value of the `episodeguid` argument passed to the request. */
            episodeguid?: components["schemas"]["query_episodeguid"];
        };
        value_byepisodeguid: {
            /** @description Description of the method for providing "Value for Value" payments */
            model?: components["schemas"]["model_v4v"];
            /** @description List of destinations where "Value for Value" payments should be sent. */
            destinations?: components["schemas"]["destinations_v4v"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_episode"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
        } | null;
        /**
         * @description JSON data where key is the `podcastguid` and value is a list of `episodeguid` values.
         * @example {
         *       "917393e3-1b1e-5cef-ace4-edaa54e1f810": [
         *         "PC20141",
         *         "PC20142",
         *         "PC20143"
         *       ],
         *       "c73b1a23-1c28-5edb-94c3-10d1745d0877": [
         *         "bdea6759-a7b6-4c0d-9d1e-acca3133f4a9"
         *       ]
         *     }
         */
        value_batch_byepisodeguid: {
            [key: string]: string[];
        };
        /**
         * @example {
         *       "917393e3-1b1e-5cef-ace4-edaa54e1f810": [
         *         "PC20141",
         *         "PC20142",
         *         "PC20143"
         *       ],
         *       "c73b1a23-1c28-5edb-94c3-10d1745d0877": [
         *         "bdea6759-a7b6-4c0d-9d1e-acca3133f4a9"
         *       ]
         *     }
         */
        guids: {
            [key: string]: string[];
        };
        query_guids: {
            /** @description The `podcastguid` and `episodeguid` values passed to the request. */
            guids?: components["schemas"]["guids"];
        };
        /** @description Information for supporting the podcast via one of the "Value for Value" methods. */
        value_byepisodeguid_batch: {
            /**
             * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
             *
             *
             *     See the namespace spec for
             *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
             */
            podcastGUID?: components["schemas"]["podcastguid"];
            /** @description The unique identifier for the episode */
            guid?: components["schemas"]["guid"];
            /** @description Name of the episode */
            title?: components["schemas"]["title_episode"];
            /** @description Name of the feed */
            feedTitle?: components["schemas"]["title_feed"];
            /** @description Description of the method for providing "Value for Value" payments */
            model?: components["schemas"]["model_v4v"];
            /** @description List of destinations where "Value for Value" payments should be sent. */
            destinations?: components["schemas"]["destinations_v4v"];
        };
        value_guid_list: components["schemas"]["value_byepisodeguid_batch"][];
        /** @example 4257865 */
        feedCountTotal: number;
        /** @example 143953477 */
        episodeCountTotal: number;
        /** @example 97522 */
        feedsWithNewEpisodes3days: number;
        /** @example 212322 */
        feedsWithNewEpisodes10days: number;
        /** @example 306748 */
        feedsWithNewEpisodes30days: number;
        /** @example 436933 */
        feedsWithNewEpisodes90days: number;
        /** @example 21916 */
        feedsWithValueBlocks: number;
        stats: {
            /** @description Total podcast feeds in the index. */
            feedCountTotal?: components["schemas"]["feedCountTotal"];
            /** @description Total individual podcast episodes in the index. */
            episodeCountTotal?: components["schemas"]["episodeCountTotal"];
            /** @description Podcast feeds with a new episode released in the last 3 days. */
            feedsWithNewEpisodes3days?: components["schemas"]["feedsWithNewEpisodes3days"];
            /** @description Podcast feeds with a new episode released in the last 10 days. */
            feedsWithNewEpisodes10days?: components["schemas"]["feedsWithNewEpisodes10days"];
            /** @description Podcast feeds with a new episode released in the last 30 days. */
            feedsWithNewEpisodes30days?: components["schemas"]["feedsWithNewEpisodes30days"];
            /** @description Podcast feeds with a new episode released in the last 90 days. */
            feedsWithNewEpisodes90days?: components["schemas"]["feedsWithNewEpisodes90days"];
            /**
             * @description Podcast feeds with a
             *     [`podcast:value`](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#value)
             *     tag in at least 1 episode.
             */
            feedsWithValueBlocks?: components["schemas"]["feedsWithValueBlocks"];
        };
        /** @example 2 */
        id_category: number;
        /** @example Books */
        name_category: string;
        feed_categories: {
            /** @description The internal PodcastIndex.org category ID. */
            id?: components["schemas"]["id_category"];
            /** @description The category name. */
            name?: components["schemas"]["name_category"];
        };
        feeds_categories: components["schemas"]["feed_categories"][] | null;
        /**
         * @example true
         * @enum {string}
         */
        existed: "true" | "false";
    };
    responses: {
        /** @description Invalid request */
        400: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "status": "false",
                 *       "description": "Invalid parameters"
                 *     }
                 */
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Not authenticated */
        401: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /** @example Authorization header value either not set or blank. */
                "application/json": string;
            };
        };
        /** @description Success */
        itunes_replacement: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Number of items returned in request */
                    resultCount?: components["schemas"]["resultCount"];
                    /** @description List of feeds matching request */
                    results?: components["schemas"]["itunes_replacement_results"];
                };
            };
        };
        /** @description Success */
        search_byterm: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Search terms passed to request */
                    query?: components["schemas"]["query_search"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        search_byperson: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of episodes matching request */
                    items?: components["schemas"]["items_byperson"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Search terms passed to request */
                    query?: components["schemas"]["query_search"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_byfeedid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_id"];
                    /** @description Known details of podcast feed */
                    feed?: components["schemas"]["feed_podcast"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_byfeedurl: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_url"];
                    /** @description Known details of podcast feed */
                    feed?: components["schemas"]["feed_podcast"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_byitunesid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_id"];
                    /** @description Known details of podcast feed */
                    feed?: components["schemas"]["feed_itunes"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_byguid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_guid"];
                    /** @description Known details of podcast feed */
                    feed?: components["schemas"]["feed_podcast"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_bytag: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds_bytag"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Total number of feeds returnable by endpoint */
                    total?: components["schemas"]["total"];
                    /**
                     * @description Feed ID to pass to next `start_at` to get next batch of feeds
                     *
                     *
                     *     Only returned when `start_at` passed to request
                     */
                    nextStartAt?: components["schemas"]["nextStartAt"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        bymedium: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `medium` parameter used in request */
                    medium?: components["schemas"]["medium"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_trending: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds_trending"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Value of `since` parameter passed to request. */
                    since?: components["schemas"]["since"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_dead: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds_dead"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        podcasts_batch_byguid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Indicates if data was found for all `podcastguid` and `episodeguid` values. */
                    allFound?: components["schemas"]["allfound"];
                    /** @description Number of value data returned. */
                    found?: components["schemas"]["found"];
                    /** @description List of feeds with matching GUID */
                    feeds?: components["schemas"]["feeds_batch"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        episodes_byfeedid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of live episodes for feed */
                    liveItems?: components["schemas"]["liveItems_podcast"];
                    /** @description List of episodes matching request */
                    items?: components["schemas"]["items_podcast"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    query?: components["schemas"]["query_podcast_id_single"] | components["schemas"]["query_podcast_id_multiple"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        episodes_byfeedurl: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of episodes matching request */
                    items?: components["schemas"]["items_podcast"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_url"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        episodes_byitunesid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of episodes matching request */
                    items?: components["schemas"]["items_itunesId"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value passed to request in the `id` field */
                    query?: components["schemas"]["id_query"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        episodes_byid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description The internal PodcastIndex.org episode ID. */
                    id?: components["schemas"]["id_episode"];
                    /** @description Episode data */
                    episode?: components["schemas"]["episode_object"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        episodes_byguid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Value passed to request in the `feedid` parameter */
                    id?: components["schemas"]["feedid_query"];
                    /** @description Value passed to request in the `feedurl` parameter. If no `feedurl` passed, value will be null. */
                    url?: components["schemas"]["feedurl_query"];
                    /**
                     * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
                     *
                     *
                     *     See the namespace spec for
                     *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
                     */
                    podcastGuid?: components["schemas"]["podcastguid"];
                    /** @description Value passed to request in the `guid` parameter. */
                    guid?: components["schemas"]["guid_query"];
                    /** @description Episode data */
                    episode?: components["schemas"]["episode_object"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        episodes_live: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of episodes matching request */
                    items?: components["schemas"]["items_live"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        episodes_random: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of episodes matching request */
                    episodes?: components["schemas"]["episodes_random_array"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        recent_episodes: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of episodes matching request */
                    items?: components["schemas"]["items_recent"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        recent_feeds: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds_recent"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Value of `since` parameter passed to request. */
                    since?: components["schemas"]["since"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        recent_newfeeds: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds_recent_new"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        recent_newvaluefeeds: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of feeds matching request */
                    feeds?: components["schemas"]["feeds_recent_value"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Value of `since` parameter passed to request. */
                    since?: components["schemas"]["since"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        recent_data: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Number of items in the `feeds` returned in request */
                    feedCount?: components["schemas"]["feedCount"];
                    /** @description Number of items in the `items` returned in request */
                    itemCount?: components["schemas"]["itemCount"];
                    /** @description Value of `max` parameter passed to request. */
                    max?: components["schemas"]["max"];
                    /** @description Value of `since` parameter passed to request. */
                    since?: components["schemas"]["since"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                    /** @description Value to pass as `since` parameter to get next batch of data */
                    nextSince?: components["schemas"]["nextSince"];
                    /** @description Object containing the recent data */
                    data?: components["schemas"]["data"];
                };
            };
        };
        /** @description Success */
        recent_soundbites: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of soundbites matching request */
                    items?: components["schemas"]["items_soundbites"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        value_byfeedid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_id"];
                    /**
                     * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
                     *
                     *
                     *     Examples:
                     *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
                     *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
                     */
                    value?: components["schemas"]["value"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        value_byfeedurl: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_url"];
                    /**
                     * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
                     *
                     *
                     *     Examples:
                     *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
                     *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
                     */
                    value?: components["schemas"]["value"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        value_bypodcastguid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_guid_id"];
                    /**
                     * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
                     *
                     *
                     *     Examples:
                     *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
                     *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
                     */
                    value?: components["schemas"]["value"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        value_byepisodeguid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_byepisodeguid"];
                    /**
                     * @description Information for supporting the podcast via one of the "Value for Value" methods. May not be reported.
                     *
                     *
                     *     Examples:
                     *       - `lightning` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=169991&pretty
                     *       - `webmonetization` value type: https://api.podcastindex.org/api/1.0/podcasts/byfeedid?id=779873&pretty
                     */
                    value?: components["schemas"]["value_byepisodeguid"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        value_batch_byepisodeguid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Object containing the input query data */
                    query?: components["schemas"]["query_guids"];
                    /** @description List of value blocks */
                    value?: components["schemas"]["value_guid_list"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                    /** @description Indicates if data was found for all `podcastguid` and `episodeguid` values. */
                    allFound?: components["schemas"]["allfound"];
                    /** @description Number of value data returned. */
                    found?: components["schemas"]["found"];
                };
            };
        };
        /** @description Success */
        stats_current: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description An array statistic properties */
                    stats?: components["schemas"]["stats"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        categories_list: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description List of categories */
                    feeds?: components["schemas"]["feeds_categories"];
                    /** @description Number of items returned in request */
                    count?: components["schemas"]["count"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        hub_pubnotify: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        add_byfeedurl: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description The internal PodcastIndex.org Feed ID. */
                    feedId?: components["schemas"]["id_feed"];
                    /** @description Indicates if feed already exists in the index */
                    existed?: components["schemas"]["existed"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
        /** @description Success */
        add_byitunesid: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": {
                    /** @description Indicates API request status */
                    status?: components["schemas"]["status"];
                    /** @description Description of the response */
                    description?: components["schemas"]["description_response"];
                };
            };
        };
    };
    parameters: {
        /**
         * @description The term to search for
         * @example batman
         */
        term_itunes: string;
        /**
         * @description If present, makes the output “pretty” to help with debugging.
         *
         *
         *     Parameter shall not have a value
         */
        pretty: boolean;
        /** @description The iTunes Feed ID to search for */
        id_feed_podcast_itunes: number;
        /**
         * @description The iTunes entity type to look in
         * @example podcast
         */
        entity: "podcast";
        /**
         * @description Terms to search for
         * @example batman university
         */
        q: string;
        /**
         * @description Only returns feeds with a `value` block of the specified type. Use `any` to return feeds with any `value` block.
         * @example
         */
        val: "any" | "lightning" | "hive" | "webmonetization";
        /**
         * @description Maximum number of results to return.
         * @example 10
         */
        max: number;
        /**
         * @description Only returns feeds with an `itunesId`.
         * @example true
         */
        aponly: boolean;
        /**
         * @description If present, only non-explicit feeds will be returned.
         *     Meaning, feeds where the `itunes:explicit` flag is set to `false`.
         *
         *
         *     Parameter shall not have a value
         */
        clean: boolean;
        /** @description If present, include similar matches in search response. For `search/byterm`, prioritizes title matches. */
        similar: boolean;
        /**
         * @description If present, return the full text value of any text fields (ex: `description`).
         *     If not provided, field value is truncated to 100 words.
         *
         *
         *     Parameter shall not have a value
         */
        fulltext: boolean;
        /**
         * @description Person search for
         * @example adam curry
         */
        q_person: string;
        /**
         * @description The PodcastIndex Feed ID
         * @example 75075
         */
        id_feed_podcast_pi: number;
        /**
         * @description Podcast feed URL
         * @example https://feeds.theincomparable.com/batmanuniversity
         */
        url: string;
        /**
         * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
         *
         *
         *     See the namespace spec for
         *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
         * @example 9b024349-ccf0-5f69-a609-6b82873eab3c
         */
        guid_feed_podcast: string;
        /**
         * @description Get feeds supporting the [`podcast:value`](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#value) tag.
         *
         *
         *     Parameter shall not have a value
         */
        "podcast-value": boolean;
        /**
         * @description Get feeds supporting the [`podcast:valueTimeSplit`](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#value-time-split) tag.
         *
         *
         *     Parameter shall not have a value
         */
        "podcast-valueTimeSplit": boolean;
        /**
         * @description Maximum number of results to return.
         * @example 200
         */
        max_5000: number;
        /**
         * @description Feed ID to start at for request
         * @example 1
         */
        start_at: number;
        /**
         * @description The medium value to search for.
         *
         *
         *     Full list of possible values documented in
         *     [medium](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#medium) tag spec.
         * @example film
         */
        medium: "audiobook" | "blog" | "film" | "music" | "newsletter" | "podcast" | "video";
        /**
         * @description Return items since the specified epoch timestamp.
         * @example 1612125785
         */
        since: number;
        /**
         * @description Specifying a language code (like "en") will return only episodes having that specific language.
         *
         *
         *     You can specify multiple languages by separating them with commas.
         *
         *
         *     If you also want to return episodes that have no language given, use the token "unknown". (ex. en,es,ja,unknown).
         *
         *
         *     Values are not case sensitive.
         */
        lang: string;
        /**
         * @description Use this argument to specify that you **ONLY** want episodes with these categories in the results.
         *
         *
         *     Separate multiple categories with commas.
         *
         *
         *     You may specify either the Category ID and/or the Category Name.
         *
         *
         *     Values are not case sensitive.
         *
         *
         *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
         *
         *
         *     Category numbers and names can be found in the
         *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
         */
        cat: string;
        /**
         * @description Use this argument to specify categories of episodes to **NOT** show in the results.
         *
         *
         *     Separate multiple categories with commas.
         *
         *
         *     You may specify either the Category ID and/or the Category Name.
         *
         *
         *     Values are not case sensitive.
         *
         *
         *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
         *
         *
         *     Category numbers and names can be found in the
         *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
         */
        notcat: string;
        /**
         * @description The PodcastIndex Feed ID or IDs to search for.
         *
         *
         *     If searching for multiple IDs, separate values with a comma. A maximum of 200 IDs can be provided.
         */
        id_feed_episode_pi: string;
        /**
         * @description The URL for the episode enclosure to get the information for.
         * @example https://op3.dev/e/mp3s.nashownotes.com/NA-1551-2023-04-30-Final.mp3
         */
        enclosure: string;
        /**
         * @description If present, returns only the most recent (newest) episode for each specified feed id.
         *
         *
         *     Parameter shall not have a value
         */
        newest: boolean;
        /**
         * @description The PodcastIndex episode ID to search for.
         * @example 16795089
         */
        id_episode_pi: number;
        /**
         * @description The guid value for the episode to retrieve.
         *
         *
         *       This value is the value specified in the feed's `<guid>` field.
         * @example PC2084
         */
        guid_episode: string;
        /**
         * @description The Feed URL
         * @example http://mp3s.nashownotes.com/pc20rss.xml
         */
        feedurl: string;
        /**
         * @description The PodcastIndex Feed ID
         * @example 920666
         */
        feedid: string;
        /**
         * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
         *
         *
         *     See the namespace spec for
         *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
         * @example 917393e3-1b1e-5cef-ace4-edaa54e1f810
         */
        podcastguid_optional: string;
        /**
         * @description Maximum number of results to return.
         * @example 2
         */
        max_random: number;
        /**
         * @description Maximum number of results to return.
         * @example 7
         */
        max_recent_episodes: number;
        /**
         * @description Any item containing this string will be discarded from the result set.
         *
         *
         *     This may, in certain cases, reduce your set size below your `max` value.
         *
         *
         *     Matches against the `title` and URL properties.
         * @example religion
         */
        excludeString: string;
        /**
         * @description If you pass a PodcastIndex Episode ID, you will get recent episodes before that ID, allowing you to walk back
         *     through the episode history sequentially.
         * @example 1721351091
         */
        before: number;
        /**
         * @description Maximum number of results to return.
         * @example 20
         */
        max_recent_feeds: number;
        /**
         * @description The PodcastIndex Feed ID to start from (or go to if `desc` specified).
         *
         *
         *     If `since` parameter also specified, value of `since` is ignored.
         * @example 2653471
         */
        feedid_newfeeds: string;
        /**
         * @description If present, display feeds in descending order.
         *
         *
         *     Only applicable when using `feedid` parameter.
         *
         *
         *     Parameter shall not have a value
         */
        desc: boolean;
        /**
         * @description Maximum number of results to return (includes both `feeds` and `items`).
         * @example 200
         */
        max_recent_data: number;
        /**
         * @description Maximum number of soundbites to return.
         * @example 20
         */
        max_recent_soundbites: number;
        /**
         * @description The PodcastIndex Feed ID to search for.
         * @example 75075
         */
        id_feed_episode_pi_single: number;
        /**
         * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
         *
         *
         *     See the namespace spec for
         *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
         * @example 917393e3-1b1e-5cef-ace4-edaa54e1f810
         */
        podcastguid: string;
        /**
         * @description The guid specified by the `<guid>` in the episode `<item>`.
         * @example PC20143
         */
        episodeguid: string;
        /**
         * @description The PodcastIndex Feed ID
         *
         *
         *     The `id` or the `url` is required.
         * @example 75075
         */
        id_feed_podcast_pi_pubnotify: number;
        /**
         * @description Podcast feed URL
         *
         *
         *     The `id` or the `url` is required.
         * @example https://feeds.theincomparable.com/batmanuniversity
         */
        url_pubnotify: string;
        /**
         * @description The md5 hash of the following feed items in hex format.
         *     If known, allows for easier duplicate checking.
         *
         *       - `title`
         *       - `link`
         *       - `feedLanguage`
         *       - `generator`
         *       - `author`
         *       - `ownerName`
         *       - `ownerEmail` (note: not exposed via the API)
         *
         *     Pseudo-code:
         *
         *           chash = md5(title+link+feedLanguage+generator+author+ownerName+ownerEmail)
         * @example ad651c60eaaf3344595c0dd0bd787993
         */
        chash: string;
        /**
         * @description If this parameter is given, and the existing feed has no associated iTunes ID, it will be associated with this ID.
         *     If an existing iTunes ID is already associated with this feed it will **NOT** be changed.
         * @example 1441923632
         */
        itunesid: number;
        /**
         * @description The iTunes ID to add
         * @example 1441923632
         */
        id_itunes_add: number;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    search: {
        parameters: {
            query: {
                /**
                 * @description The term to search for
                 * @example batman
                 */
                term: components["parameters"]["term_itunes"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["itunes_replacement"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    lookup: {
        parameters: {
            query: {
                /** @description The iTunes Feed ID to search for */
                id: components["parameters"]["id_feed_podcast_itunes"];
                /**
                 * @description The iTunes entity type to look in
                 * @example podcast
                 */
                entity: components["parameters"]["entity"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["itunes_replacement"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "search/byterm": {
        parameters: {
            query: {
                /**
                 * @description Terms to search for
                 * @example batman university
                 */
                q: components["parameters"]["q"];
                /**
                 * @description Only returns feeds with a `value` block of the specified type. Use `any` to return feeds with any `value` block.
                 * @example
                 */
                val?: components["parameters"]["val"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description Only returns feeds with an `itunesId`.
                 * @example true
                 */
                aponly?: components["parameters"]["aponly"];
                /**
                 * @description If present, only non-explicit feeds will be returned.
                 *     Meaning, feeds where the `itunes:explicit` flag is set to `false`.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                clean?: components["parameters"]["clean"];
                /** @description If present, include similar matches in search response. For `search/byterm`, prioritizes title matches. */
                similar?: components["parameters"]["similar"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["search_byterm"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "search/bytitle": {
        parameters: {
            query: {
                /**
                 * @description Terms to search for
                 * @example batman university
                 */
                q: components["parameters"]["q"];
                /**
                 * @description Only returns feeds with a `value` block of the specified type. Use `any` to return feeds with any `value` block.
                 * @example
                 */
                val?: components["parameters"]["val"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description If present, only non-explicit feeds will be returned.
                 *     Meaning, feeds where the `itunes:explicit` flag is set to `false`.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                clean?: components["parameters"]["clean"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
                /** @description If present, include similar matches in search response. For `search/byterm`, prioritizes title matches. */
                similar?: components["parameters"]["similar"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["search_byterm"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "search/byperson": {
        parameters: {
            query: {
                /**
                 * @description Person search for
                 * @example adam curry
                 */
                q: components["parameters"]["q_person"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["search_byperson"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "search/music/byterm": {
        parameters: {
            query: {
                /**
                 * @description Terms to search for
                 * @example batman university
                 */
                q: components["parameters"]["q"];
                /**
                 * @description Only returns feeds with a `value` block of the specified type. Use `any` to return feeds with any `value` block.
                 * @example
                 */
                val?: components["parameters"]["val"];
                /**
                 * @description Only returns feeds with an `itunesId`.
                 * @example true
                 */
                aponly?: components["parameters"]["aponly"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description If present, only non-explicit feeds will be returned.
                 *     Meaning, feeds where the `itunes:explicit` flag is set to `false`.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                clean?: components["parameters"]["clean"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["search_byterm"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/byfeedid": {
        parameters: {
            query: {
                /**
                 * @description The PodcastIndex Feed ID
                 * @example 75075
                 */
                id: components["parameters"]["id_feed_podcast_pi"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["podcasts_byfeedid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/byfeedurl": {
        parameters: {
            query: {
                /**
                 * @description Podcast feed URL
                 * @example https://feeds.theincomparable.com/batmanuniversity
                 */
                url: components["parameters"]["url"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["podcasts_byfeedurl"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/byitunesid": {
        parameters: {
            query: {
                /** @description The iTunes Feed ID to search for */
                id: components["parameters"]["id_feed_podcast_itunes"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["podcasts_byitunesid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/byguid": {
        parameters: {
            query: {
                /**
                 * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
                 *
                 *
                 *     See the namespace spec for
                 *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
                 * @example 9b024349-ccf0-5f69-a609-6b82873eab3c
                 */
                guid: components["parameters"]["guid_feed_podcast"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["podcasts_byguid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/bytag": {
        parameters: {
            query?: {
                /**
                 * @description Get feeds supporting the [`podcast:value`](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#value) tag.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                "podcast-value"?: components["parameters"]["podcast-value"];
                /**
                 * @description Get feeds supporting the [`podcast:valueTimeSplit`](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#value-time-split) tag.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                "podcast-valueTimeSplit"?: components["parameters"]["podcast-valueTimeSplit"];
                /**
                 * @description Maximum number of results to return.
                 * @example 200
                 */
                max?: components["parameters"]["max_5000"];
                /**
                 * @description Feed ID to start at for request
                 * @example 1
                 */
                start_at?: components["parameters"]["start_at"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["podcasts_bytag"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/bymedium": {
        parameters: {
            query?: {
                /**
                 * @description The medium value to search for.
                 *
                 *
                 *     Full list of possible values documented in
                 *     [medium](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#medium) tag spec.
                 * @example film
                 */
                medium?: components["parameters"]["medium"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["bymedium"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/trending": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description Specifying a language code (like "en") will return only episodes having that specific language.
                 *
                 *
                 *     You can specify multiple languages by separating them with commas.
                 *
                 *
                 *     If you also want to return episodes that have no language given, use the token "unknown". (ex. en,es,ja,unknown).
                 *
                 *
                 *     Values are not case sensitive.
                 */
                lang?: components["parameters"]["lang"];
                /**
                 * @description Use this argument to specify that you **ONLY** want episodes with these categories in the results.
                 *
                 *
                 *     Separate multiple categories with commas.
                 *
                 *
                 *     You may specify either the Category ID and/or the Category Name.
                 *
                 *
                 *     Values are not case sensitive.
                 *
                 *
                 *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
                 *
                 *
                 *     Category numbers and names can be found in the
                 *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
                 */
                cat?: components["parameters"]["cat"];
                /**
                 * @description Use this argument to specify categories of episodes to **NOT** show in the results.
                 *
                 *
                 *     Separate multiple categories with commas.
                 *
                 *
                 *     You may specify either the Category ID and/or the Category Name.
                 *
                 *
                 *     Values are not case sensitive.
                 *
                 *
                 *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
                 *
                 *
                 *     Category numbers and names can be found in the
                 *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
                 */
                notcat?: components["parameters"]["notcat"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["podcasts_trending"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/dead": {
        parameters: {
            query?: {
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["podcasts_dead"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "podcasts/batch/byguid": {
        parameters: {
            query?: {
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get episode value data */
        requestBody: {
            content: {
                "application/json": components["schemas"]["podcasts_batch_byguid"];
            };
        };
        responses: {
            200: components["responses"]["podcasts_batch_byguid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/byfeedid": {
        parameters: {
            query: {
                /**
                 * @description The PodcastIndex Feed ID or IDs to search for.
                 *
                 *
                 *     If searching for multiple IDs, separate values with a comma. A maximum of 200 IDs can be provided.
                 */
                id: components["parameters"]["id_feed_episode_pi"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description The URL for the episode enclosure to get the information for.
                 * @example https://op3.dev/e/mp3s.nashownotes.com/NA-1551-2023-04-30-Final.mp3
                 */
                enclosure?: components["parameters"]["enclosure"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, returns only the most recent (newest) episode for each specified feed id.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                newest?: components["parameters"]["newest"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_byfeedid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/byfeedurl": {
        parameters: {
            query: {
                /**
                 * @description Podcast feed URL
                 * @example https://feeds.theincomparable.com/batmanuniversity
                 */
                url: components["parameters"]["url"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_byfeedurl"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/bypodcastguid": {
        parameters: {
            query: {
                /**
                 * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
                 *
                 *
                 *     See the namespace spec for
                 *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
                 * @example 9b024349-ccf0-5f69-a609-6b82873eab3c
                 */
                guid: components["parameters"]["guid_feed_podcast"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_byfeedurl"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/byitunesid": {
        parameters: {
            query: {
                /** @description The iTunes Feed ID to search for */
                id: components["parameters"]["id_feed_podcast_itunes"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description The URL for the episode enclosure to get the information for.
                 * @example https://op3.dev/e/mp3s.nashownotes.com/NA-1551-2023-04-30-Final.mp3
                 */
                enclosure?: components["parameters"]["enclosure"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_byitunesid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/byid": {
        parameters: {
            query: {
                /**
                 * @description The PodcastIndex episode ID to search for.
                 * @example 16795089
                 */
                id: components["parameters"]["id_episode_pi"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_byid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/byguid": {
        parameters: {
            query: {
                /**
                 * @description The guid value for the episode to retrieve.
                 *
                 *
                 *       This value is the value specified in the feed's `<guid>` field.
                 * @example PC2084
                 */
                guid: components["parameters"]["guid_episode"];
                /**
                 * @description The Feed URL
                 * @example http://mp3s.nashownotes.com/pc20rss.xml
                 */
                feedurl?: components["parameters"]["feedurl"];
                /**
                 * @description The PodcastIndex Feed ID
                 * @example 920666
                 */
                feedid?: components["parameters"]["feedid"];
                /**
                 * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
                 *
                 *
                 *     See the namespace spec for
                 *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
                 * @example 917393e3-1b1e-5cef-ace4-edaa54e1f810
                 */
                podcastguid?: components["parameters"]["podcastguid_optional"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_byguid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/live": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return.
                 * @example 10
                 */
                max?: components["parameters"]["max"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_live"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "episodes/random": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return.
                 * @example 2
                 */
                max?: components["parameters"]["max_random"];
                /**
                 * @description Specifying a language code (like "en") will return only episodes having that specific language.
                 *
                 *
                 *     You can specify multiple languages by separating them with commas.
                 *
                 *
                 *     If you also want to return episodes that have no language given, use the token "unknown". (ex. en,es,ja,unknown).
                 *
                 *
                 *     Values are not case sensitive.
                 */
                lang?: components["parameters"]["lang"];
                /**
                 * @description Use this argument to specify that you **ONLY** want episodes with these categories in the results.
                 *
                 *
                 *     Separate multiple categories with commas.
                 *
                 *
                 *     You may specify either the Category ID and/or the Category Name.
                 *
                 *
                 *     Values are not case sensitive.
                 *
                 *
                 *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
                 *
                 *
                 *     Category numbers and names can be found in the
                 *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
                 */
                cat?: components["parameters"]["cat"];
                /**
                 * @description Use this argument to specify categories of episodes to **NOT** show in the results.
                 *
                 *
                 *     Separate multiple categories with commas.
                 *
                 *
                 *     You may specify either the Category ID and/or the Category Name.
                 *
                 *
                 *     Values are not case sensitive.
                 *
                 *
                 *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
                 *
                 *
                 *     Category numbers and names can be found in the
                 *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
                 */
                notcat?: components["parameters"]["notcat"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["episodes_random"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "recent/episodes": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return.
                 * @example 7
                 */
                max?: components["parameters"]["max_recent_episodes"];
                /**
                 * @description Any item containing this string will be discarded from the result set.
                 *
                 *
                 *     This may, in certain cases, reduce your set size below your `max` value.
                 *
                 *
                 *     Matches against the `title` and URL properties.
                 * @example religion
                 */
                excludeString?: components["parameters"]["excludeString"];
                /**
                 * @description If you pass a PodcastIndex Episode ID, you will get recent episodes before that ID, allowing you to walk back
                 *     through the episode history sequentially.
                 * @example 1721351091
                 */
                before?: components["parameters"]["before"];
                /**
                 * @description If present, return the full text value of any text fields (ex: `description`).
                 *     If not provided, field value is truncated to 100 words.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                fulltext?: components["parameters"]["fulltext"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["recent_episodes"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "recent/feeds": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return.
                 * @example 20
                 */
                max?: components["parameters"]["max_recent_feeds"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description Specifying a language code (like "en") will return only episodes having that specific language.
                 *
                 *
                 *     You can specify multiple languages by separating them with commas.
                 *
                 *
                 *     If you also want to return episodes that have no language given, use the token "unknown". (ex. en,es,ja,unknown).
                 *
                 *
                 *     Values are not case sensitive.
                 */
                lang?: components["parameters"]["lang"];
                /**
                 * @description Use this argument to specify that you **ONLY** want episodes with these categories in the results.
                 *
                 *
                 *     Separate multiple categories with commas.
                 *
                 *
                 *     You may specify either the Category ID and/or the Category Name.
                 *
                 *
                 *     Values are not case sensitive.
                 *
                 *
                 *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
                 *
                 *
                 *     Category numbers and names can be found in the
                 *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
                 */
                cat?: components["parameters"]["cat"];
                /**
                 * @description Use this argument to specify categories of episodes to **NOT** show in the results.
                 *
                 *
                 *     Separate multiple categories with commas.
                 *
                 *
                 *     You may specify either the Category ID and/or the Category Name.
                 *
                 *
                 *     Values are not case sensitive.
                 *
                 *
                 *     The `cat` and `notcat` filters can be used together to fine tune a very specific result set.
                 *
                 *
                 *     Category numbers and names can be found in the
                 *     [Podcast Namespace documentation](https://github.com/Podcastindex-org/podcast-namespace/blob/main/categories.json)
                 */
                notcat?: components["parameters"]["notcat"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["recent_feeds"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "recent/newfeeds": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return.
                 * @example 20
                 */
                max?: components["parameters"]["max_recent_feeds"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description The PodcastIndex Feed ID to start from (or go to if `desc` specified).
                 *
                 *
                 *     If `since` parameter also specified, value of `since` is ignored.
                 * @example 2653471
                 */
                feedid?: components["parameters"]["feedid_newfeeds"];
                /**
                 * @description If present, display feeds in descending order.
                 *
                 *
                 *     Only applicable when using `feedid` parameter.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                desc?: components["parameters"]["desc"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["recent_newfeeds"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "recent/newvaluefeeds": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return.
                 * @example 20
                 */
                max?: components["parameters"]["max_recent_feeds"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["recent_newvaluefeeds"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "recent/data": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of results to return (includes both `feeds` and `items`).
                 * @example 200
                 */
                max?: components["parameters"]["max_recent_data"];
                /**
                 * @description Return items since the specified epoch timestamp.
                 * @example 1612125785
                 */
                since?: components["parameters"]["since"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["recent_data"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "recent/soundbites": {
        parameters: {
            query?: {
                /**
                 * @description Maximum number of soundbites to return.
                 * @example 20
                 */
                max?: components["parameters"]["max_recent_soundbites"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["recent_soundbites"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "value/byfeedid": {
        parameters: {
            query: {
                /**
                 * @description The PodcastIndex Feed ID to search for.
                 * @example 75075
                 */
                id: components["parameters"]["id_feed_episode_pi_single"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["value_byfeedid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "value/byfeedurl": {
        parameters: {
            query: {
                /**
                 * @description Podcast feed URL
                 * @example https://feeds.theincomparable.com/batmanuniversity
                 */
                url: components["parameters"]["url"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["value_byfeedurl"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "value/bypodcastguid": {
        parameters: {
            query: {
                /**
                 * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
                 *
                 *
                 *     See the namespace spec for
                 *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
                 * @example 9b024349-ccf0-5f69-a609-6b82873eab3c
                 */
                guid: components["parameters"]["guid_feed_podcast"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["value_bypodcastguid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "value/byepisodeguid": {
        parameters: {
            query: {
                /**
                 * @description The GUID from the `podcast:guid` tag in the feed. This value is a unique, global identifier for the podcast.
                 *
                 *
                 *     See the namespace spec for
                 *     [guid](https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md#guid) for details.
                 * @example 917393e3-1b1e-5cef-ace4-edaa54e1f810
                 */
                podcastguid: components["parameters"]["podcastguid"];
                /**
                 * @description The guid specified by the `<guid>` in the episode `<item>`.
                 * @example PC20143
                 */
                episodeguid: components["parameters"]["episodeguid"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["value_byepisodeguid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "value/batch/byepisodeguid": {
        parameters: {
            query?: {
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get episode value data */
        requestBody: {
            content: {
                "application/json": components["schemas"]["value_batch_byepisodeguid"];
            };
        };
        responses: {
            200: components["responses"]["value_batch_byepisodeguid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "stats/current": {
        parameters: {
            query?: {
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["stats_current"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "categories/list": {
        parameters: {
            query?: {
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["categories_list"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "hub/pubnotify": {
        parameters: {
            query?: {
                /**
                 * @description The PodcastIndex Feed ID
                 *
                 *
                 *     The `id` or the `url` is required.
                 * @example 75075
                 */
                id?: components["parameters"]["id_feed_podcast_pi_pubnotify"];
                /**
                 * @description Podcast feed URL
                 *
                 *
                 *     The `id` or the `url` is required.
                 * @example https://feeds.theincomparable.com/batmanuniversity
                 */
                url?: components["parameters"]["url_pubnotify"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["hub_pubnotify"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "add/byfeedurl:get": {
        parameters: {
            query: {
                /**
                 * @description Podcast feed URL
                 * @example https://feeds.theincomparable.com/batmanuniversity
                 */
                url: components["parameters"]["url"];
                /**
                 * @description The md5 hash of the following feed items in hex format.
                 *     If known, allows for easier duplicate checking.
                 *
                 *       - `title`
                 *       - `link`
                 *       - `feedLanguage`
                 *       - `generator`
                 *       - `author`
                 *       - `ownerName`
                 *       - `ownerEmail` (note: not exposed via the API)
                 *
                 *     Pseudo-code:
                 *
                 *           chash = md5(title+link+feedLanguage+generator+author+ownerName+ownerEmail)
                 * @example ad651c60eaaf3344595c0dd0bd787993
                 */
                chash: components["parameters"]["chash"];
                /**
                 * @description If this parameter is given, and the existing feed has no associated iTunes ID, it will be associated with this ID.
                 *     If an existing iTunes ID is already associated with this feed it will **NOT** be changed.
                 * @example 1441923632
                 */
                itunesid?: components["parameters"]["itunesid"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["add_byfeedurl"];
            302: components["responses"]["add_byfeedurl"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "add/byfeedurl:post": {
        parameters: {
            query: {
                /**
                 * @description Podcast feed URL
                 * @example https://feeds.theincomparable.com/batmanuniversity
                 */
                url: components["parameters"]["url"];
                /**
                 * @description If this parameter is given, and the existing feed has no associated iTunes ID, it will be associated with this ID.
                 *     If an existing iTunes ID is already associated with this feed it will **NOT** be changed.
                 * @example 1441923632
                 */
                itunesid?: components["parameters"]["itunesid"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["add_byfeedurl"];
            302: components["responses"]["add_byfeedurl"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "add/byitunesid:get": {
        parameters: {
            query?: {
                /**
                 * @description The iTunes ID to add
                 * @example 1441923632
                 */
                id?: components["parameters"]["id_itunes_add"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["add_byitunesid"];
            302: components["responses"]["add_byitunesid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
    "add/byitunesid:post": {
        parameters: {
            query?: {
                /**
                 * @description The iTunes ID to add
                 * @example 1441923632
                 */
                id?: components["parameters"]["id_itunes_add"];
                /**
                 * @description If present, makes the output “pretty” to help with debugging.
                 *
                 *
                 *     Parameter shall not have a value
                 */
                pretty?: components["parameters"]["pretty"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["add_byitunesid"];
            302: components["responses"]["add_byitunesid"];
            400: components["responses"]["400"];
            401: components["responses"]["401"];
        };
    };
}
