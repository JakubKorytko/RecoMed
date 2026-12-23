import { useIsFocused, useLocalSearchParams } from 'expo-router';
import { useEffect, useEffectEvent, useState } from 'react';
import { useAppRouter } from '@navigation';
import { useAPI, useRevalidateOnFocus } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import canCreateMedicalCase from '@src/utils/userCapabilities';
import useOnChange from '@src/hooks/useOnChange';
import type { APITypes } from '@api';
import type { HomeData, HomeWidePanel } from './types';

const emptyStats = {
  totalPhysicians: 0,
  activeToday: 0,
  totalCases: 0,
  totalDiscussions: 0,
} as const satisfies APITypes.Stats.CommunityStats;

const HOME_TAB_ROUTES = ['/', '/(tabs)'] as const;

function useHomeData(): HomeData {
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
    revalidate: revalidateFeedData,
  } = useAPI('feed$getFeed', { placeholder: [] });
  const {
    value: communityStats,
    status: statsStatus,
    refresh: refetchStats,
    revalidate: revalidateStats,
  } = useAPI('stats$getCommunityStats', { placeholder: emptyStats });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchFeedData();
    await refetchStats();
    setRefreshing(false);
  };

  useRevalidateOnFocus(HOME_TAB_ROUTES, revalidateFeedData, revalidateStats);

  const [leftPanel, setLeftPanel] = useState<HomeWidePanel | null>(null);
  const isFocused = useIsFocused();

  useOnChange([isWide], () => {
    setLeftPanel(isWide ? null : widePanel);
    if (!isWide) setWidePanel('feed');
  });

  const openLeftPanel = useEffectEvent((panel: HomeWidePanel) => {
    if (!isFocused) return;
    if (panel === 'interactionChecker') {
      router.push('/tools/interaction-checker');
    }
    if (panel === 'drugLookup') router.push('/tools/drug-lookup');
  });

  // When the window gets narrow, move the tool from the side panel to its own screen.
  useEffect(() => {
    if (leftPanel) openLeftPanel(leftPanel);
  }, [leftPanel]);

  const toolValue = typeof tool === 'string' ? tool : tool?.[0];
  useOnChange([isWide, toolValue], () => {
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
  });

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

  const openCases = () => {
    router.push('/(tabs)/cases');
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

  const handleCasePress = (caseData: APITypes.Cases.MedicalCaseListItem) => {
    router.push(`/case/${caseData.id}`);
  };

  const handleDiscussionPress = (
    discussion: APITypes.Discussions.DiscussionListItem,
  ) => {
    router.push(`/discussion/${discussion.id}`);
  };

  const safeUser = currentUser;
  const userStatus = currentUserStatus;
  const userCanCreateCase = canCreateMedicalCase(safeUser?.role);

  return {
    refresh: { refreshing, onRefresh },
    feed: {
      items: feed,
      status: feedStatus,
      onCasePress: handleCasePress,
      onDiscussionPress: handleDiscussionPress,
    },
    stats: { community: communityStats, status: statsStatus },
    user: {
      session: safeUser,
      status: userStatus,
      canCreateCase: userCanCreateCase,
    },
    wide: { panel: widePanel, setTool: setWideTool },
    actions: {
      openDrugLookup,
      openCases,
      openCommunity,
      goToNewCase,
      goToNewDiscussion,
    },
  };
}

export default useHomeData;
