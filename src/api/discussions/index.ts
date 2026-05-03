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
  updateDiscussion: '/discussions/:discussionId/',
  deleteDiscussion: '/discussions/:discussionId/',
  addReply: '/discussions/:discussionId/add_reply/',
  updateReply: '/discussions/:discussionId/update_reply/',
  deleteReply: '/discussions/:discussionId/delete_reply/',
  getReplyHistory:
    '/discussions/:discussionId/reply_history/?reply_id=:replyId',
  likeDiscussion: '/discussions/:discussionId/like/',
  likeReply: '/discussions/:discussionId/like_reply/',
  getDiscussionContentHistory: '/discussions/:discussionId/content_history/',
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

  $updateDiscussion: routes.updateDiscussion.patch<
    {
      title?: string;
      content?: string;
      category?: APITypes.Discussions.DiscussionCategory;
      isPinned?: boolean;
      isLocked?: boolean;
    },
    APITypes.Discussions.Discussion
  >(),

  $deleteDiscussion: routes.deleteDiscussion.delete<
    undefined,
    { deleted: boolean }
  >(),

  $updateReply: routes.updateReply.patch<
    { replyId: number; content: string },
    APITypes.Discussions.DiscussionReply
  >(),

  $deleteReply: routes.deleteReply.delete<
    { replyId: number; reasonSource?: string },
    { deleted: boolean }
  >(),

  $getReplyHistory: routes.getReplyHistory.get<{
    revisions: APITypes.Discussions.DiscussionReplyRevision[];
    deletions: APITypes.Discussions.DiscussionReplyDeletionRecord[];
  }>(),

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

  $getDiscussionContentHistory: routes.getDiscussionContentHistory.get<{
    revisions: APITypes.Discussions.DiscussionContentRevision[];
    deletions: APITypes.Discussions.DiscussionDeletionRecord[];
  }>(),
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
