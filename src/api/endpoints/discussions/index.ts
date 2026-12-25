// ============ Discussions API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type {
  DiscussionListItem,
  DiscussionDetail,
  DiscussionCategory,
  DiscussionContentRevision,
  DiscussionDeletionRecord,
  DiscussionReply,
  DiscussionReplyDeletionRecord,
  DiscussionReplyRevision,
} from './models';
import type { ContentObject, LikesObject } from '@api/types/request.types';
import type { API, PaginatedResponse } from '@api/types/internal.types';

const authRoutes = {
  getAllDiscussions: '/discussions/',
  getDiscussionsByAuthor: '/discussions/?author_id=:authorId',
  getDiscussionById: '/discussions/:discussionId/',
  getDiscussionsByCategory: '/discussions/by_category/?category=:category',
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
  ...authRoutes,
});

const transforms = {
  getAllDiscussions: (data: PaginatedResponse<DiscussionListItem> | null) => {
    if (!data) return [];
    return data.results.sort((a, b) => {
      // Pinned first, then by date
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  },
  getDiscussionsByAuthor: (
    data: PaginatedResponse<DiscussionListItem> | null,
  ) => {
    if (!data) return [];
    return data.results.sort((a, b) => {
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

const authApi = Auth({
  $getAllDiscussions: routes.getAllDiscussions.get<
    PaginatedResponse<DiscussionListItem>,
    DiscussionListItem[]
  >({ transform: transforms.getAllDiscussions }),

  $getDiscussionsByAuthor: routes.getDiscussionsByAuthor.get<
    PaginatedResponse<DiscussionListItem>,
    DiscussionListItem[]
  >({ transform: transforms.getDiscussionsByAuthor }),

  $getDiscussionById: routes.getDiscussionById.get<DiscussionDetail>(),

  $getDiscussionsByCategory:
    routes.getDiscussionsByCategory.get<DiscussionListItem[]>(),

  $getMyDiscussions: routes.getMyDiscussions.get<DiscussionListItem[]>(),

  $createDiscussion: routes.createDiscussion.post<
    Partial<DiscussionDetail>,
    DiscussionDetail
  >(),

  $updateDiscussion: routes.updateDiscussion.patch<
    {
      title?: string;
      content?: string;
      category?: DiscussionCategory;
      isPinned?: boolean;
      isLocked?: boolean;
    },
    DiscussionDetail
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
  >({ transform: transforms.addReply }),

  $likeDiscussion: routes.likeDiscussion.post<
    undefined,
    LikesObject,
    LikesObject | null
  >({ transform: transforms.likeDiscussion }),

  $likeReply: routes.likeReply.post<
    { replyId: number },
    LikesObject,
    LikesObject | null
  >({ transform: (data) => data }),

  $getDiscussionContentHistory: routes.getDiscussionContentHistory.get<{
    revisions: DiscussionContentRevision[];
    deletions: DiscussionDeletionRecord[];
  }>(),
}) satisfies API;

const discussionsApi = authApi satisfies API;

export default discussionsApi;
export type * as DiscussionsTypes from './models';
