import values from '@src/values';
import { getCaseCommentCount, getCaseImageCount } from '@src/utils/listMetrics';
import type { GetFilteredCasesArgs } from './types';

const getFilteredCases = ({
  cases,
  activeTab,
  searchQuery,
  activeFilter,
  currentUserId,
}: GetFilteredCasesArgs) => {
  let filtered = cases;

  if (activeTab === 'doctorQueue') {
    filtered = filtered.filter((c) => {
      const stateMatch = !!values.reviewStates.find((s) => s === c.status);
      const reviewedByMe =
        c.currentAssignee?.id === currentUserId ||
        c.secondOpinionAssignee?.id === currentUserId;
      return stateMatch && reviewedByMe;
    });
  } else if (activeTab !== 'all' && activeTab !== 'myCases') {
    filtered = filtered.filter((c) => c.status === activeTab);
  }

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.symptoms.some((s) => s.toLowerCase().includes(query)) ||
        c.tags.some((t) => t.toLowerCase().includes(query)),
    );
  }

  // Apply sorting based on an active filter
  switch (activeFilter) {
    case 'urgent':
      filtered = filtered.filter((c) => c.isUrgent);
      filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
    case 'latest':
      filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
    case 'mostLiked':
      filtered.sort((a, b) => b.likes - a.likes);
      break;
    case 'mostDiscussed':
      filtered.sort((a, b) => getCaseCommentCount(b) - getCaseCommentCount(a));
      break;
    case 'withImages':
      filtered = filtered.filter((c) => getCaseImageCount(c) > 0);
      filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
  }

  return filtered;
};

export { getFilteredCases };
