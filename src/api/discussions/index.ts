// ============ Discussions API ============
import APIEndpoint from '@api/APIEndpoint.internal';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';

const discussionsApi = {
  $getAllDiscussions: APIEndpoint('/discussions/').get<
    PaginatedResponse<APITypes.Discussions.Discussion>,
    APITypes.Discussions.Discussion[]
  >((data) => {
    if (!data) return [];
    return data.results.sort((a, b) => {
      // Pinned first, then by date
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }),

  $getDiscussionById: APIEndpoint(
    '/discussions/:discussionId',
  ).get<APITypes.Discussions.Discussion>(),

  $getDiscussionsByCategory: APIEndpoint(
    '/discussions/by_category/:category',
  ).get<APITypes.Discussions.Discussion[]>(),

  $getMyDiscussions: APIEndpoint('/discussions/my_discussions/').get<
    APITypes.Discussions.Discussion[]
  >(),

  $createDiscussion: APIEndpoint('/discussions/').post<
    Partial<APITypes.Discussions.Discussion>,
    APITypes.Discussions.Discussion
  >(),

  $addReply: APIEndpoint('/discussions/:discussionId/add_reply').post<
    { content: string },
    APITypes.Discussions.DiscussionReply,
    boolean
  >((data) => !!data?.content),

  $likeDiscussion: APIEndpoint('/discussions/:discussionId/like').post<
    undefined,
    { likes: number },
    boolean
  >((data) => !!data?.likes),
} as const satisfies API;

export default discussionsApi;
export type * as DiscussionsTypes from './models';
