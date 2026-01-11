import type { APITypes } from '@api';
import type { DiscussionSortFilter } from '@src/types/filters';

const getFilteredDiscussions = ({
  discussions,
  activeTab,
  searchQuery,
  sortBy,
}: {
  discussions: APITypes.Discussions.Discussion[];
  activeTab: string;
  searchQuery: string;
  sortBy: DiscussionSortFilter;
}) =>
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
      switch (sortBy) {
        case 'latest':
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case 'popular':
          return b.likes - a.likes;
        case 'mostReplies':
          return b.replies.length - a.replies.length;
        default:
          return 0;
      }
    });

export { getFilteredDiscussions };
