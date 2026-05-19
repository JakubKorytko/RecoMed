// ============ Discussions API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type {
  Discussion,
  DiscussionCategory,
  DiscussionContentRevision,
  DiscussionDeletionRecord,
  DiscussionReply,
  DiscussionReplyDeletionRecord,
  DiscussionReplyRevision,
} from './models';
import type { ContentObject, LikesObject } from '@api/types/request.types';
import type { API, PaginatedResponse } from '@api/types/internal.types';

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
  getAllDiscussions: (data: PaginatedResponse<Discussion> | null) => {
    if (!data) return [];
    return data.results.sort((a, b) => {
      // Pinned first, then by date
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  },
  addReply: (data: DiscussionReply | null) => {
    if (!data?.content) {
      return null;
    }
    return data;
  },
  likeDiscussion: (data: LikesObject | null) => data,
};

// Auth required endpoints
const authApi = Auth({
  $getMyDiscussions: routes.getMyDiscussions.get<Discussion[]>(),

  $createDiscussion: routes.createDiscussion.post<
    Partial<Discussion>,
    Discussion
  >(),

  $updateDiscussion: routes.updateDiscussion.patch<
    {
      title?: string;
      content?: string;
      category?: DiscussionCategory;
      isPinned?: boolean;
      isLocked?: boolean;
    },
    Discussion
  >(),

  $deleteDiscussion: routes.deleteDiscussion.delete<
    undefined,
    { deleted: boolean }
  >(),

  $updateReply: routes.updateReply.patch<
    { replyId: number; content: string },
    DiscussionReply
  >(),

  $deleteReply: routes.deleteReply.delete<
    { replyId: number; reasonSource?: string },
    { deleted: boolean }
  >(),

  $getReplyHistory: routes.getReplyHistory.get<{
    revisions: DiscussionReplyRevision[];
    deletions: DiscussionReplyDeletionRecord[];
  }>(),

  $addReply: routes.addReply.post<
    ContentObject & {
      parentReplyId?: number;
      replyToAuthorName?: string;
      replyToExcerpt?: string;
    },
    DiscussionReply,
    DiscussionReply | null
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
    revisions: DiscussionContentRevision[];
    deletions: DiscussionDeletionRecord[];
  }>(),
}) satisfies API;

// Public endpoints (no auth required)
const publicApi = {
  $getAllDiscussions: routes.getAllDiscussions.get<
    PaginatedResponse<Discussion>,
    Discussion[]
  >(transforms.getAllDiscussions),

  $getDiscussionById: routes.getDiscussionById.get<Discussion>(),

  $getDiscussionsByCategory:
    routes.getDiscussionsByCategory.get<Discussion[]>(),
};

const discussionsApi = {
  ...authApi,
  ...publicApi,
} satisfies API;

export default discussionsApi;
export type * as DiscussionsTypes from './models';
