import { useLocalSearchParams, usePathname } from 'expo-router';
import { useEffect, useState } from 'react';
import { useAppRouter } from '@navigation';
import { DataPreserve, useAPI } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import canCreateMedicalCase from '@src/utils/userCapabilities';
import type { APITypes } from '@api';
import type { HomeData, HomeWidePanel } from './types';

const emptyStats = {
  totalPhysicians: 0,
  activeToday: 0,
  totalCases: 0,
  totalDiscussions: 0,
} as const satisfies APITypes.Stats.CommunityStats;

function useHomeData(): HomeData {
  const pathname = usePathname();
  const router = useAppRouter();
  const { tool } = useLocalSearchParams<{ tool?: string | string[] }>();
  const { isWide } = useResponsiveLayout();
  const { currentUser, currentUserStatus } = useDataBank();
  const [refreshing, setRefreshing] = useState(false);

  const [widePanel, setWidePanel] = useState<HomeWidePanel>(() => {
    const toolValue = typeof tool === 'string' ? tool : tool?.[0];
    if (toolValue === 'drug-lookup') return 'drugLookup' as const;
    if (toolValue === 'interaction-checker')
      return 'interactionChecker' as const;
    return 'feed' as const;
  });

  const {
    value: feed,
    status: feedStatus,
    refresh: refetchFeedData,
  } = useAPI('feed$getFeed', { placeholder: [] });
  const {
    value: communityStats,
    status: statsStatus,
    refresh: refetchStats,
  } = useAPI('stats$getCommunityStats', { placeholder: emptyStats });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchFeedData();
    await refetchStats();
    setRefreshing(false);
  };

  useEffect(() => {
    const onHomeRoute = pathname === '/' || pathname === '/(tabs)';
    if (!onHomeRoute) {
      return;
    }
    if (DataPreserve.shouldSuppressMountRefetch()) {
      return;
    }
    void refetchFeedData();
    void refetchStats();
  }, [pathname, refetchFeedData, refetchStats]);

  useEffect(() => {
    if (!isWide) {
      setWidePanel('feed');
    }
  }, [isWide]);

  useEffect(() => {
    const toolValue = typeof tool === 'string' ? tool : tool?.[0];
    let nextPanel: HomeWidePanel = 'feed';
    if (toolValue === 'drug-lookup') {
      nextPanel = 'drugLookup';
    } else if (toolValue === 'interaction-checker') {
      nextPanel = 'interactionChecker';
    }
    if (isWide) {
      setWidePanel(nextPanel);
    } else if (nextPanel !== 'feed') {
      setWidePanel('feed');
    }
  }, [isWide, tool]);

  const setWideTool = (nextPanel: HomeWidePanel) => {
    setWidePanel(nextPanel);

    if (nextPanel === 'feed') {
      router.replace('/(tabs)', { keepFetchedData: true });
      return;
    }

    router.replace(
      {
        pathname: '/(tabs)',
        params: {
          tool:
            nextPanel === 'drugLookup' ? 'drug-lookup' : 'interaction-checker',
        },
      },
      { keepFetchedData: true },
    );
  };

  const openDrugLookup = () => {
    if (isWide) {
      setWideTool('drugLookup');
      return;
    }
    router.push('/tools/drug-lookup');
  };

  const openCommunity = () => {
    router.push('/(tabs)/community');
  };

  const goToNewCase = () => {
    router.push('/case/new');
  };

  const goToNewDiscussion = () => {
    router.push('/discussion/new');
  };

  const handleCasePress = (caseData: APITypes.Cases.MedicalCase) => {
    router.push(`/case/${caseData.id}`);
  };

  const handleDiscussionPress = (
    discussion: APITypes.Discussions.Discussion,
  ) => {
    router.push(`/discussion/${discussion.id}`);
  };

  const safeUser = currentUser;
  const userStatus = currentUserStatus;
  const userCanCreateCase = canCreateMedicalCase(safeUser?.role);

  return {
    refreshing,
    onRefresh,
    feed,
    feedStatus,
    communityStats,
    statsStatus,
    safeUser,
    userStatus,
    userCanCreateCase,
    widePanel,
    setWideTool,
    openDrugLookup,
    openCommunity,
    goToNewCase,
    goToNewDiscussion,
    handleCasePress,
    handleDiscussionPress,
  };
}

export default useHomeData;
