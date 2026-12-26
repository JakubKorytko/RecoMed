import { callAPI, usePagedList } from '@api';
import type { APITypes } from '@api';
import type { PhysicianTab } from './types';

/** The author's cases and discussions, loaded page by page for the open tab. */
function usePhysicianPosts(authorId: string, activeTab: PhysicianTab) {
  const cases = usePagedList<APITypes.Cases.MedicalCaseListItem>(
    'cases$getCasesByAuthor',
    authorId,
    (page) => callAPI('cases$getCasesByAuthor', { authorId, page }),
  );
  const discussions = usePagedList<APITypes.Discussions.DiscussionListItem>(
    'discussions$getDiscussionsByAuthor',
    authorId,
    (page) => callAPI('discussions$getDiscussionsByAuthor', { authorId, page }),
  );

  return {
    cases: cases.items,
    discussions: discussions.items,
    casesTotal: cases.total,
    discussionsTotal: discussions.total,
    onEndReached: () => {
      void (activeTab === 'cases' ? cases : discussions).loadMore();
    },
  };
}

export default usePhysicianPosts;
