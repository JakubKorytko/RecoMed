import values from '@src/values';
import type { APITypes } from '@api';
import type { GetFilteredCasesArgs } from './types';

const countCaseComments = (comments: APITypes.Cases.CaseComment[]): number =>
  comments.reduce(
    (total, comment) => total + 1 + countCaseComments(comment.replies ?? []),
    0,
  );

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
      const assignedToMe = c.currentAssignee?.id === currentUserId;
      const unassigned = !c.currentAssignee;
      return stateMatch && (assignedToMe || unassigned);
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
      filtered.sort(
        (a, b) => countCaseComments(b.comments) - countCaseComments(a.comments),
      );
      break;
    case 'withImages':
      filtered = filtered.filter((c) => c.images.length > 0);
      filtered.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
  }

  return filtered;
};

export { countCaseComments, getFilteredCases };
