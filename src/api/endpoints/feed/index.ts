// ============ Feed API ============
import bindRoutes from '@api/helpers/bindRoutes';
import type { FeedItem } from './models';
import type { API } from '@api/types/internal.types';

// All feed routes are public
const routes = bindRoutes({
  getFeed: '/feed/',
  refreshFeed: '/feed/',
});

// All feed endpoints are public (no auth required)
const feedApi = {
  $getFeed: routes.getFeed.get<FeedItem[]>(),

  $refreshFeed: routes.refreshFeed.get<FeedItem[]>(),
} satisfies API;

export default feedApi;
export type * as FeedTypes from './models';
