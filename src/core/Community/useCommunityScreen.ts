import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { APITypes } from '@api';
import type { CommunityScreenData } from './types';

function useCommunityScreen(): CommunityScreenData {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<DiscussionCategoryFilter>('all');
  const {
    value: discussions,
    status: discussionsStatus,
    refresh: refetchDiscussions,
  } = useAPI('discussions$getAllDiscussions', { placeholder: [] });
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians', { placeholder: [] });
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { content, contentGroup } = useContent();
  const showActivePhysicians = shouldShowOnlineIndicators();
  const categories = contentGroup('discussions.categories');

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchDiscussions();
    await refetchPhysicians();
    setRefreshing(false);
  };

  const handlePhysicianPress = (physician: APITypes.User.User) => {
    router.push(`/physicians/${physician.id}`);
  };

  const openAllPhysicians = () => {
    router.push('/physicians/all');
  };

  const openNewDiscussion = () => {
    router.push('/discussion/new');
  };

  const tabs = Object.entries(categories).map(([key, value]) => ({
    key,
    label: value,
    count:
      key === 'all'
        ? discussions.length
        : discussions.filter((d) => d.category === key).length,
  }));

  return {
    content,
    activeTab,
    setActiveTab,
    discussions,
    discussionsStatus,
    physicians,
    physiciansStatus,
    refreshing,
    searchQuery,
    setSearchQuery,
    showActivePhysicians,
    onRefresh,
    handlePhysicianPress,
    openAllPhysicians,
    openNewDiscussion,
    tabs,
  };
}

export default useCommunityScreen;
