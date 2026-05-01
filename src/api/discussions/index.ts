// ============ Discussions API ============
import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import type { ContentObject, LikesObject } from '@api/request.types';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';

const publicRoutes = {
  getAllDiscussions: '/discussions/',
  getDiscussionById: '/discussions/:discussionId/',
  getDiscussionsByCategory: '/discussions/by_category/?category=:category',
} as const;

const authRoutes = {
  getMyDiscussions: '/discussions/my_discussions/',
  createDiscussion: '/discussions/',
  addReply: '/discussions/:discussionId/add_reply/',
  likeDiscussion: '/discussions/:discussionId/like/',
  likeReply: '/discussions/:discussionId/like_reply/',
} as const;

const routes = bindRoutes({
  ...publicRoutes,
  ...authRoutes,
});

const transforms = {
  getAllDiscussions: (
    data: PaginatedResponse<APITypes.Discussions.Discussion> | null,
  ) => {
    if (!data) return [];
    return data.results.sort((a, b) => {
      // Pinned first, then by date
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  },
  addReply: (data: APITypes.Discussions.DiscussionReply | null) =>
    !!data?.content,
  likeDiscussion: (data: LikesObject | null) => data,
};

// Auth required endpoints
const authApi = Auth({
  $getMyDiscussions:
    routes.getMyDiscussions.get<APITypes.Discussions.Discussion[]>(),

  $createDiscussion: routes.createDiscussion.post<
    Partial<APITypes.Discussions.Discussion>,
    APITypes.Discussions.Discussion
  >(),

  $addReply: routes.addReply.post<
    ContentObject & {
      parentReplyId?: number;
      replyToAuthorName?: string;
      replyToExcerpt?: string;
    },
    APITypes.Discussions.DiscussionReply,
    boolean
  >(transforms.addReply),

  $likeDiscussion: routes.likeDiscussion.post<
    undefined,
    LikesObject,
    LikesObject | null
  >(transforms.likeDiscussion),

  $likeReply: routes.likeReply.post<
    { replyId: number },
    LikesObject,
    LikesObject | null
  >((data) => data),
}) satisfies API;

// Public endpoints (no auth required)
const publicApi = {
  $getAllDiscussions: routes.getAllDiscussions.get<
    PaginatedResponse<APITypes.Discussions.Discussion>,
    APITypes.Discussions.Discussion[]
  >(transforms.getAllDiscussions),

  $getDiscussionById:
    routes.getDiscussionById.get<APITypes.Discussions.Discussion>(),

  $getDiscussionsByCategory:
    routes.getDiscussionsByCategory.get<APITypes.Discussions.Discussion[]>(),
};

const discussionsApi = {
  ...authApi,
  ...publicApi,
} satisfies API;

export default discussionsApi;
export type * as DiscussionsTypes from './models';
