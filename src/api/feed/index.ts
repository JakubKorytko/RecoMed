// ============ Feed API ============
import APIEndpoint from '@api/APIEndpoint.internal';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const feedApi = {
  $getFeed: APIEndpoint('/feed/').get<APITypes.Feed.FeedItem[]>(),

  $refreshFeed: APIEndpoint('/feed/').get<APITypes.Feed.FeedItem[]>(),
} as const satisfies API;

export default feedApi;
export type * as FeedTypes from './models';
