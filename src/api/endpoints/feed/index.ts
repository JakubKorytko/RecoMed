// ============ Feed API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type { FeedItem } from './models';
import type { API } from '@api/types/internal.types';

const routes = bindRoutes({
  getFeed: '/feed/',
});

const feedApi = Auth({
  $getFeed: routes.getFeed.get<FeedItem[]>(),
}) satisfies API;

export default feedApi;
export type * as FeedTypes from './models';
