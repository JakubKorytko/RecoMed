import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useAppRouter } from '@navigation';
import {
  APIStatus,
  callAPI,
  useAPI,
  useRevalidateOnFocus,
  usePagedList,
} from '@api';
import useDebounced from '@src/hooks/useDebounced';
import useOnChange from '@src/hooks/useOnChange';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useNewDiscussions from './useNewDiscussions';
import type {
  DiscussionCategoryFilter,
  DiscussionSortFilter,
} from '@src/types/filters';
import type { SetStateAction } from 'react';
import type { APITypes } from '@api';
import type { CommunityScreenData } from './types';

const COMMUNITY_TAB_ROUTES = ['/community', '/(tabs)/community'] as const;

function useCommunityScreen(): CommunityScreenData {
  const router = useAppRouter();
  const { currentUser } = useDataBank();
  const [activeTab, setActiveTab] = useState<DiscussionCategoryFilter>('all');
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
    revalidate: revalidatePhysicians,
  } = useAPI('user$getAllPhysicians', { placeholder: [] });
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<DiscussionSortFilter>('latest');
  const { content, contentGroup } = useContent();
  const categories = contentGroup('discussions.categories');
  const query = useDebounced(searchQuery.trim());
  const scope = activeTab === 'mine' ? 'mine' : '';
  const category = activeTab === 'all' || scope ? '' : activeTab;
  const {
    items: discussions,
    status: discussionsStatus,
    loadMore,
    refresh: refetchDiscussions,
    revalidate: revalidateDiscussions,
  } = usePagedList<APITypes.Discussions.DiscussionListItem>(
    'discussions$getDiscussionsPage',
    [query, category, scope, sortBy].join('|'),
    (page) =>
      callAPI('discussions$getDiscussionsPage', {
        page,
        search: query,
        category,
        scope,
        sort: sortBy,
      }),
  );
  const { value: summary, revalidate: revalidateSummary } = useAPI(
    'discussions$getDiscussionSummary',
  );

  const { search: searchTagParam } = useLocalSearchParams<{
    search?: string;
  }>();
  useOnChange([searchTagParam], () => {
    if (searchTagParam) {
      setSearchQuery(searchTagParam);
      setActiveTab('all');
    }
  });

  const changeSearch = (next: SetStateAction<string>) => {
    setSearchQuery(next);
    // Editing the box drops the route param, so the same tag can be opened again.
    if (next !== searchTagParam && searchTagParam)
      router.setParams({ search: '' });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchDiscussions();
    await revalidateSummary();
    await refetchPhysicians();
    setRefreshing(false);
  };

  useRevalidateOnFocus(
    COMMUNITY_TAB_ROUTES,
    revalidateDiscussions,
    revalidateSummary,
    revalidatePhysicians,
  );

  const handlePhysicianPress = (
    physician: APITypes.User.UserPhysicianListItem,
  ) => {
    router.push(`/physicians/${physician.id}`);
  };

  const openAllPhysicians = () => {
    router.push('/physicians/all');
  };

  const openNewDiscussion = () => {
    router.push('/discussion/new');
  };

  // The first highest id becomes the "seen" mark, and a search result may not contain the newest one
  const loaded = discussionsStatus === APIStatus.success && !query;
  const newDiscussions = useNewDiscussions(
    discussions,
    loaded,
    currentUser?.id,
  );

  const countFor = (key: string) => {
    if (!summary) return '-';
    if (key === 'all') return summary.total;
    if (key === 'mine') return summary.mine;
    return (
      summary.byCategory[key as APITypes.Discussions.DiscussionCategory] ?? 0
    );
  };
  const [all, ...rest] = Object.entries(categories);
  const tabs = [
    all,
    ['mine', content('discussions.myDiscussions')],
    ...rest,
  ].map(([key, label]) => ({ key, label, count: countFor(key) }));

  return {
    tabs: { items: tabs, active: activeTab, onChange: setActiveTab },
    discussions: {
      items: discussions,
      status: discussionsStatus,
      sortBy,
      onSortChange: setSortBy,
      onEndReached: () => {
        void loadMore();
      },
    },
    popularTags: summary?.popularTags ?? [],
    physicians: {
      items: physicians,
      status: physiciansStatus,
      onPress: handlePhysicianPress,
      openAll: openAllPhysicians,
    },
    search: { query: searchQuery, onChange: changeSearch },
    refresh: { refreshing, onRefresh },
    openNewDiscussion,
    newDiscussions: {
      count: newDiscussions.count,
      onDismiss: newDiscussions.dismiss,
    },
  };
}

export default useCommunityScreen;
