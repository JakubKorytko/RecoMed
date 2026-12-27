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
  getDiscussionsPage:
    '/discussions/?page=:page&search=:search&category=:category&scope=:scope&sort=:sort',
  getDiscussionsByAuthor: '/discussions/?author_id=:authorId&page=:page',
  getDiscussionSummary: '/discussions/summary/',
  getDiscussionById: '/discussions/:discussionId/',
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

type DiscussionSummary = {
  total: number;
  mine: number;
  byCategory: Partial<Record<DiscussionCategory, number>>;
  popularTags: string[];
};

const routes = bindRoutes({
  ...authRoutes,
});

const transforms = {
  addReply: (data: DiscussionReply | null) => {
    if (!data?.content) {
      return null;
    }
    return data;
  },
  likeDiscussion: (data: LikesObject | null) => data,
};

const authApi = Auth({
  $getDiscussionsPage:
    routes.getDiscussionsPage.get<PaginatedResponse<DiscussionListItem>>(),

  $getDiscussionsByAuthor:
    routes.getDiscussionsByAuthor.get<PaginatedResponse<DiscussionListItem>>(),

  $getDiscussionSummary: routes.getDiscussionSummary.get<DiscussionSummary>(),

  $getDiscussionById: routes.getDiscussionById.get<DiscussionDetail>(),

  $createDiscussion: routes.createDiscussion.post<
    Partial<DiscussionDetail>,
    DiscussionDetail
  >(),

  $updateDiscussion: routes.updateDiscussion.patch<
    {
      title?: string;
      content?: string;
      category?: DiscussionCategory;
      tags?: string[];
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
