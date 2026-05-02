import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import ReportModal from '@components/ReportModal';
import PhysicianBio from '#app/PhysicianProfile/PhysicianBio';
import PhysicianContent from '#app/PhysicianProfile/PhysicianContent';
import PhysicianMemberSince from '#app/PhysicianProfile/PhysicianMemberSince';
import PhysicianProfileHeader from '#app/PhysicianProfile/PhysicianProfileHeader';
import PhysicianStats from '#app/PhysicianProfile/PhysicianStats';
import PhysicianTabs from '#app/PhysicianProfile/PhysicianTabs';
import usePhysicianProfileActions from '#app/PhysicianProfile/usePhysicianProfileActions';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, useAPI } from '@api';
import { shouldShowPhysicianProfileMoreMenu } from '@src/utils/featureFlags';
import { canBanUsers } from '@src/utils/moderationAccess';
import styles from '#app/PhysicianProfile/PhysicianScreen/styles';
import type { PhysicianTab } from '#app/PhysicianProfile/types';
import type { APITypes } from '@api';

type URLParams = {
  id: string;
};

function PhysicianProfileScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const { colors } = useTheme();
  const { content } = useContent();
  const [activeTab, setActiveTab] = useState<PhysicianTab>('cases');
  const [followOverride, setFollowOverride] = useState<boolean | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    targetType: APITypes.Reports.ReportTargetType;
    targetId: number;
    targetAuthorId?: number;
  } | null>(null);
  const {
    value: physician,
    status: physicianStatus,
    refresh: refreshPhysician,
  } = useAPI('user$getUserById', {
    userId: id,
  });
  const { value: allCases } = useAPI('cases$getAllCases', {
    placeholder: [],
  });
  const { value: allDiscussions } = useAPI('discussions$getAllDiscussions', {
    placeholder: [],
  });
  const { value: blockedUsers = [], refresh: refreshBlockedUsers } = useAPI(
    'user$getBlockedUsers',
    {
      placeholder: [],
    },
  );
  const isBlocked = blockedUsers.some((user) => user.id === Number(id));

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
      await Promise.all([refreshBlockedUsers(), refreshPhysician()]);
      if (!isBlocked) {
        router.replace('/(tabs)');
      }
      return;
    }
    showModal({
      title: content('common.comingSoonTitle'),
      message: content('common.comingSoonMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const { handleMoreOptions, handleMessage } = usePhysicianProfileActions({
    physician,
    isBlocked,
    onToggleBlock: handleToggleBlock,
  });

  const isOwnProfile = id === currentUser?.id?.toString();
  const canBanViewedUser =
    !isOwnProfile && canBanUsers(currentUser?.role) && Boolean(physician);
  const canBlockUser =
    !isOwnProfile &&
    Boolean(physician) &&
    physician?.role !== 'admin' &&
    physician?.role !== 'moderator';
  const isViewedUserBanned =
    Boolean(physician?.isBannedPermanently) || Boolean(physician?.bannedUntil);
  const isFollowing =
    followOverride ??
    Boolean(physician?.followers?.includes(currentUser?.id ?? -1));
  const numericId = id ? parseInt(id, 10) : undefined;
  const cases = allCases.filter((c) => c.author.id === numericId);
  const discussions = allDiscussions.filter((d) => d.author.id === numericId);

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

    const runBan = async (
      duration: '1w' | '2w' | '1m' | '3m' | 'permanent',
    ) => {
      await callAPI('user$banUser', {
        params: { userId: physician.id.toString() },
        body: {
          duration,
          reason: 'Moderation action from profile',
          category: 'moderation',
        },
      });
      await refreshPhysician();
    };

    showModal({
      title: 'Select Ban Duration',
      message: `Choose ban duration for ${physician.name}.`,
      buttons: [
        { text: '1 week', onPress: () => void runBan('1w') },
        { text: '2 weeks', onPress: () => void runBan('2w') },
        { text: '1 month', onPress: () => void runBan('1m') },
        { text: '3 months', onPress: () => void runBan('3m') },
        {
          text: 'Permanent',
          onPress: () => void runBan('permanent'),
          style: 'destructive',
        },
        { text: 'Cancel', style: 'cancel' },
      ],
      icon: 'ban-outline',
      iconColor: colors.error,
    });
  };

  const handleSubmitReport = async (reason: string, details: string) => {
    if (!reportTarget) return;
    const createResult = await callAPI('reports$createReport', {
      body: {
        targetType: reportTarget.targetType,
        targetId: reportTarget.targetId,
        reason,
        details,
      },
    });
    if (createResult.status === APIStatus.success) {
      showModal({
        title: content('common.reportSubmitted'),
        message: content('common.reportSubmittedMessage'),
        icon: 'checkmark-circle-outline',
        iconColor: colors.success,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    showModal({
      title: content('common.reportFailedTitle'),
      message: content('common.reportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  if (physicianStatus === APIStatus.success && !physician) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title={content('physician.notFound.title')}
          showBack
          onBack={() => router.back()}
        />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            {content('physician.notFound.message')}
          </Text>
        </View>
      </View>
    );
  }

  const specColor = physician
    ? colors.specializations[
        physician.specialization as keyof typeof colors.specializations
      ] || colors.primary[500]
    : colors.primary[500];

  const showProfileMoreMenu = shouldShowPhysicianProfileMoreMenu();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('physician.title')}
        showBack
        onBack={() => router.back()}
        rightAction={
          showProfileMoreMenu
            ? { icon: 'ellipsis-horizontal', onPress: handleMoreOptions }
            : undefined
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={physicianStatus}
          placeholderItemStyle={{ minHeight: 420, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: 0 }}
        >
          {physician ? (
            <>
              <PhysicianProfileHeader
                physician={physician}
                specColor={specColor}
                isOwnProfile={isOwnProfile}
                isFollowing={isFollowing}
                canBanUser={canBanViewedUser}
                isUserBanned={isViewedUserBanned}
                canBlockUser={canBlockUser}
                isBlocked={isBlocked}
                onMessage={() => {
                  void handleMessage();
                }}
                onBlockToggle={() => {
                  void handleToggleBlock();
                }}
                onReport={() =>
                  setReportTarget({
                    targetType: 'profile',
                    targetId: physician.id,
                    targetAuthorId: physician.id,
                  })
                }
                onBanUser={() => {
                  void handleBanUser();
                }}
                onFollow={handleFollow}
              />
              <PhysicianStats physician={physician} />
              <PhysicianBio bio={physician.bio} />
              <PhysicianMemberSince joinedAt={physician.joinedAt} />
              <PhysicianTabs
                activeTab={activeTab}
                casesCount={cases.length}
                discussionsCount={discussions.length}
                onChange={setActiveTab}
              />
              <PhysicianContent
                activeTab={activeTab}
                cases={cases}
                discussions={discussions}
                onCasePress={(caseId) => router.push(`/case/${caseId}`)}
                onDiscussionPress={(discussionId) =>
                  router.push(`/discussion/${discussionId}`)
                }
              />
            </>
          ) : null}
        </ApiStatusView>
      </ScrollView>
      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        onSubmit={handleSubmitReport}
      />
    </View>
  );
}

export default PhysicianProfileScreen;
