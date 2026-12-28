import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { useAppRouter } from '@navigation';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APISessionCache, APIStatus, callAPI, useAPI } from '@api';
import isMissingResource from '@src/utils/isMissingResource';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { canBanTarget } from '@src/utils/moderationAccess';
import isInFuture from '@src/utils/isInFuture';
import PhysicianProfileNotFound from '#app/PhysicianProfile/NotFound';
import PhysicianProfileScreenContent from '#app/PhysicianProfile/ScreenContent';
import usePhysicianProfileActions from '#app/PhysicianProfile/usePhysicianProfileActions';
import usePhysicianPosts from '#app/PhysicianProfile/usePhysicianPosts';
import type { BanDuration, ReportTarget } from '#app/Moderation/shared.types';
import type {
  PhysicianProfileViewProps,
  PhysicianTab,
} from '#app/PhysicianProfile/types';
import type { URLParamsWithID } from '@src/types/misc';

function PhysicianProfileScreen() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useAppRouter();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const [activeTab, setActiveTab] = useState<PhysicianTab>('cases');
  const [followOverride, setFollowOverride] = useState<boolean | null>(null);
  const [reportTarget, setReportTarget] = useState<ReportTarget>(null);
  const {
    value: physician,
    status: physicianStatus,
    refresh: refreshPhysician,
  } = useAPI('user$getUserById', {
    userId: id,
  });
  const { value: physicianStats, status: physicianStatsStatus } = useAPI(
    'stats$getUserStats',
    {
      userId: id,
    },
  );
  const posts = usePhysicianPosts(id, activeTab);
  const { value: blockedUsers = [], refresh: refreshBlockedUsers } = useAPI(
    'user$getBlockedUsers',
    {
      placeholder: [],
    },
  );
  const isBlocked = blockedUsers.some((user) => user.id === Number(id));

  const showActionFailed = () => {
    showModal({
      title: content('common.actionFailedTitle'),
      message: content('common.actionFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };
  const handleToggleBlock = async () => {
    if (!physician) return;
    const result = isBlocked
      ? await callAPI('user$unblockUser', {
          params: { userId: physician.id.toString() },
          body: undefined,
        })
      : await callAPI('user$blockUser', {
          params: { userId: physician.id.toString() },
          body: undefined,
        });
    if (result.status === APIStatus.success) {
      // A cached copy of the profile would still show it after the block.
      APISessionCache.clearSessionCache();
      await Promise.all([refreshBlockedUsers(), refreshPhysician()]);
      if (!isBlocked) {
        router.replace('/(tabs)');
      }
      return;
    }
    showActionFailed();
  };

  const handleReport = () => {
    if (!physician) return;
    setReportTarget({
      targetType: 'profile',
      targetId: physician.id,
      targetAuthorId: physician.id,
    });
  };

  const { handleMoreOptions, handleMessage } = usePhysicianProfileActions({
    physician,
    isBlocked,
    onToggleBlock: handleToggleBlock,
    onReport: handleReport,
  });

  const isOwnProfile = id === currentUser?.id.toString();
  const canBanViewedUser =
    !isOwnProfile &&
    Boolean(physician) &&
    canBanTarget(currentUser?.role, physician?.role);
  const canBlockUser =
    !isOwnProfile &&
    Boolean(physician) &&
    physician?.role !== 'admin' &&
    physician?.role !== 'moderator';
  const isViewedUserBanned =
    Boolean(physician?.isBannedPermanently) ||
    isInFuture(physician?.bannedUntil);
  const isFollowing = followOverride ?? physician?.isFollowing ?? false;
  const handleFollow = () => {
    if (!physician) return;
    void (async () => {
      const result = await callAPI('user$toggleFollow', {
        params: { userId: physician.id.toString() },
        body: undefined,
      });
      if (result.status === APIStatus.success && result.value) {
        setFollowOverride(result.value.following);
      }
    })();
  };

  const handleBanUser = async () => {
    if (!physician) return;
    if (isViewedUserBanned) {
      await callAPI('user$unbanUser', {
        params: { userId: physician.id.toString() },
        body: undefined,
      });
      await refreshPhysician();
      return;
    }

    const runBan = async (duration: BanDuration) => {
      const result = await callAPI('user$banUser', {
        params: { userId: physician.id.toString() },
        body: {
          duration,
          reason: content('physician.banReasonFromProfile'),
          category: 'moderation',
        },
      });
      if (result.status !== APIStatus.success) showActionFailed();
      await refreshPhysician();
    };

    showModal({
      title: content('physician.banDuration.title'),
      message: content('physician.banDuration.message', physician.name),
      buttons: [
        {
          text: content('physician.banDuration.options.oneWeek'),
          onPress: () => void runBan('1w'),
        },
        {
          text: content('physician.banDuration.options.twoWeeks'),
          onPress: () => void runBan('2w'),
        },
        {
          text: content('physician.banDuration.options.oneMonth'),
          onPress: () => void runBan('1m'),
        },
        {
          text: content('physician.banDuration.options.threeMonths'),
          onPress: () => void runBan('3m'),
        },
        {
          text: content('physician.banDuration.options.permanent'),
          onPress: () => void runBan('permanent'),
          style: 'destructive',
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
      icon: 'ban-outline',
      iconColor: colors.error,
    });
  };

  if (isMissingResource(physicianStatus, physician)) {
    return <PhysicianProfileNotFound onBack={() => router.back()} />;
  }

  const specColor = physician
    ? colors.specializations[physician.specialization] || colors.primary[500]
    : colors.primary[500];

  const viewProps: PhysicianProfileViewProps | null = physician
    ? {
        profile: {
          physician,
          status: physicianStatus,
          stats: physicianStats,
          statsStatus: physicianStatsStatus,
          specColor,
        },
        content: {
          activeTab,
          setActiveTab,
          ...posts,
          onOpenCase: (caseId) => router.push(`/case/${caseId}`),
          onOpenDiscussion: (discussionId) =>
            router.push(`/discussion/${discussionId}`),
        },
        relation: {
          isOwnProfile,
          isFollowing,
          isBlocked,
          isViewedUserBanned,
          canBanViewedUser,
          canBlockUser,
        },
        actions: {
          onMessage: () => {
            void handleMessage();
          },
          onBlockToggle: () => {
            void handleToggleBlock();
          },
          onReport: handleReport,
          onBanUser: () => {
            void handleBanUser();
          },
          onFollow: handleFollow,
        },
      }
    : null;

  return (
    <PhysicianProfileScreenContent
      isWide={isWide}
      viewProps={viewProps}
      status={physicianStatus}
      handleMoreOptions={handleMoreOptions}
      reportTarget={reportTarget}
      setReportTarget={setReportTarget}
      onBack={() => router.back()}
    />
  );
}

export default PhysicianProfileScreen;
