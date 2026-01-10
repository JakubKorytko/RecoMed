// ============ Discussions API ============
import { simulateAPIOperation } from '@api/helpers';
import userApi from '@api/user';
import mockDiscussions from './data';
import type { API } from '@api/types';
import type { Discussion } from '@src/types/discussion';

const currentUser = userApi._currentUser;

const discussionsApi = {
  $getAllDiscussions: async (): Promise<Discussion[]> => {
    await simulateAPIOperation(500);
    return mockDiscussions.sort((a, b) => {
      // Pinned first, then by date
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  },

  $getDiscussionById: async (
    discussionId: string,
  ): Promise<Discussion | null> => {
    await simulateAPIOperation(400);
    return mockDiscussions.find((d) => d.id === discussionId) || null;
  },

  $getDiscussionsByCategory: async (
    category: string,
  ): Promise<Discussion[]> => {
    await simulateAPIOperation(400);
    return mockDiscussions.filter((d) => d.category === category);
  },

  $getMyDiscussions: async (): Promise<Discussion[]> => {
    await simulateAPIOperation(400);
    return mockDiscussions.filter((d) => d.author.id === currentUser.id);
  },

  $createDiscussion: async (data: Partial<Discussion>): Promise<Discussion> => {
    await simulateAPIOperation(700);
    const newDiscussion: Discussion = {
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
