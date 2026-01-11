// ============ Discussions API ============
import { simulateAPIOperation } from '@api/helpers';
import userApi from '@api/user';
import discussions from '@api/db/discussions';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const currentUser = userApi._currentUser;

const discussionsApi = {
  $getAllDiscussions: async (): Promise<APITypes.Discussions.Discussion[]> => {
    await simulateAPIOperation(500);
    return discussions.sort((a, b) => {
      // Pinned first, then by date
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  },

  $getDiscussionById: async (
    discussionId: string,
  ): Promise<APITypes.Discussions.Discussion | null> => {
    await simulateAPIOperation(400);
    return discussions.find((d) => d.id === discussionId) || null;
  },

  $getDiscussionsByCategory: async (
    category: string,
  ): Promise<APITypes.Discussions.Discussion[]> => {
    await simulateAPIOperation(400);
    return discussions.filter((d) => d.category === category);
  },

  $getMyDiscussions: async (): Promise<APITypes.Discussions.Discussion[]> => {
    await simulateAPIOperation(400);
    return discussions.filter((d) => d.author.id === currentUser.id);
  },

  $createDiscussion: async (
    data: Partial<APITypes.Discussions.Discussion>,
  ): Promise<APITypes.Discussions.Discussion> => {
    await simulateAPIOperation(700);
    const newDiscussion: APITypes.Discussions.Discussion = {
      id: `disc-${Date.now()}`,
      title: data.title || '',
      content: data.content || '',
      category: data.category || 'general',
      author: currentUser,
      participants: [],
      replies: [],
      tags: data.tags || [],
      isPinned: false,
      isLocked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      likes: 0,
    };
    return newDiscussion;
  },

  $addReply: async (
    discussionId: string,
    content: string,
  ): Promise<boolean> => {
    await simulateAPIOperation(400, discussionId, content);
    return true;
  },

  $likeDiscussion: async (discussionId: string): Promise<boolean> => {
    await simulateAPIOperation(200, discussionId);
    return true;
  },
} as const satisfies API;

export default discussionsApi;
export type * as DiscussionsTypes from './models';
