import { getDiscussionReplyCount } from '@src/utils/listMetrics';
import type { GetFilteredDiscussionsArgs } from './types';

const getFilteredDiscussions = ({
  discussions,
  activeTab,
  searchQuery,
  sortBy,
}: GetFilteredDiscussionsArgs) =>
  discussions
    .filter((d) => {
      if (activeTab !== 'all' && d.category !== activeTab) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          d.title.toLowerCase().includes(query) ||
          d.content.toLowerCase().includes(query) ||
          d.tags.some((tag) => tag.toLowerCase().includes(query))
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      switch (sortBy) {
        case 'latest':
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case 'popular':
          return b.likes - a.likes;
        case 'mostReplies':
          return getDiscussionReplyCount(b) - getDiscussionReplyCount(a);
        default:
          return 0;
      }
    });

export { getFilteredDiscussions };
