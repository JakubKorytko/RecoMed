// ============ Feed API ============
import bindRoutes from '@api/bindRoutes';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

// All feed routes are public
const routes = bindRoutes({
  getFeed: '/feed/',
  refreshFeed: '/feed/',
});

// All feed endpoints are public (no auth required)
const feedApi = {
  $getFeed: routes.getFeed.get<APITypes.Feed.FeedItem[]>(),

  $refreshFeed: routes.refreshFeed.get<APITypes.Feed.FeedItem[]>(),
} satisfies API;

export default feedApi;
export type * as FeedTypes from './models';
