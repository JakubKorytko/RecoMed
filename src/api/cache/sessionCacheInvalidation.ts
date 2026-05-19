import { invalidateSessionCache } from './callAPISessionCache';

const invalidateApis = (...apis: string[]) => {
  for (const api of apis) {
    invalidateSessionCache(api);
  }
};

const invalidateFeed = () => {
  invalidateSessionCache('feed$getFeed');
};

/** All case list endpoints shown on the Cases tab. */
const invalidateCaseLists = () => {
  invalidateApis(
    'cases$getAllCases',
    'cases$getMyCases',
    'cases$getDoctorQueue',
    'cases$getUrgentCases',
  );
  invalidateFeed();
};

const invalidateCaseDetail = (caseId: string) => {
  invalidateSessionCache('cases$getCaseById', { caseId });
};

const invalidateCaseData = (caseId?: string) => {
  invalidateCaseLists();
  if (caseId) {
    invalidateCaseDetail(caseId);
  }
};

const invalidateDiscussionLists = () => {
  invalidateSessionCache('discussions$getAllDiscussions');
  invalidateFeed();
};

const invalidateDiscussionDetail = (discussionId: string) => {
  invalidateSessionCache('discussions$getDiscussionById', {
    discussionId,
  });
};

const invalidateDiscussionData = (discussionId?: string) => {
  invalidateDiscussionLists();
  if (discussionId) {
    invalidateDiscussionDetail(discussionId);
  }
};

const invalidateConversations = () => {
  invalidateSessionCache('messages$getConversations');
};

const invalidateCommunityStats = () => {
  invalidateSessionCache('stats$getCommunityStats');
};

export {
  invalidateCaseData,
  invalidateCaseDetail,
  invalidateCommunityStats,
  invalidateConversations,
  invalidateDiscussionData,
  invalidateDiscussionDetail,
  invalidateDiscussionLists,
  invalidateFeed,
};
