import { useState } from 'react';
import { useAppRouter } from '@navigation';
import { APIStatus, useAPI, useRevalidateOnFocus } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import useNewDiscussions from './useNewDiscussions';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { APITypes } from '@api';
import type { CommunityScreenData } from './types';

const COMMUNITY_TAB_ROUTES = ['/community', '/(tabs)/community'] as const;

function useCommunityScreen(): CommunityScreenData {
  const router = useAppRouter();
  const { currentUser } = useDataBank();
  const [activeTab, setActiveTab] = useState<DiscussionCategoryFilter>('all');
  const {
    value: discussions,
    status: discussionsStatus,
    refresh: refetchDiscussions,
    revalidate: revalidateDiscussions,
  } = useAPI('discussions$getAllDiscussions', { placeholder: [] });
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
    revalidate: revalidatePhysicians,
  } = useAPI('user$getAllPhysicians', { placeholder: [] });
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { contentGroup } = useContent();
  const showActivePhysicians = shouldShowOnlineIndicators();
  const categories = contentGroup('discussions.categories');

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchDiscussions();
    await refetchPhysicians();
    setRefreshing(false);
  };

  useRevalidateOnFocus(
    COMMUNITY_TAB_ROUTES,
    revalidateDiscussions,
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

  const loaded = discussionsStatus === APIStatus.success;
  const newDiscussions = useNewDiscussions(
    discussions,
    loaded,
    currentUser?.id,
  );

  const tabs = Object.entries(categories).map(([key, value]) => ({
    key,
    label: value,
    count: loaded
      ? discussions.filter((d) => key === 'all' || d.category === key).length
      : '-',
  }));

  return {
    tabs: { items: tabs, active: activeTab, onChange: setActiveTab },
    discussions: { items: discussions, status: discussionsStatus },
    physicians: {
      items: physicians,
      status: physiciansStatus,
      showActive: showActivePhysicians,
      onPress: handlePhysicianPress,
      openAll: openAllPhysicians,
    },
    search: { query: searchQuery, onChange: setSearchQuery },
    refresh: { refreshing, onRefresh },
    openNewDiscussion,
    newDiscussions: {
      count: newDiscussions.count,
      onDismiss: newDiscussions.dismiss,
    },
  };
}

export default useCommunityScreen;
