import React from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import PhysicianBio from '#app/PhysicianProfile/PhysicianBio';
import PhysicianContent from '#app/PhysicianProfile/PhysicianContent';
import PhysicianMemberSince from '#app/PhysicianProfile/PhysicianMemberSince';
import PhysicianProfileHeader from '#app/PhysicianProfile/PhysicianProfileHeader';
import PhysicianStats from '#app/PhysicianProfile/PhysicianStats';
import PhysicianTabs from '#app/PhysicianProfile/PhysicianTabs';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { PhysicianProfileViewProps } from './types';

function PhysicianProfileWide({
  physician,
  physicianStatus,
  physicianStats,
  physicianStatsStatus,
  activeTab,
  setActiveTab,
  cases,
  discussions,
  isOwnProfile,
  isFollowing,
  isBlocked,
  isViewedUserBanned,
  canBanViewedUser,
  canBlockUser,
  specColor,
  onMessage,
  onBlockToggle,
  onReport,
  onBanUser,
  onFollow,
  onOpenCase,
  onOpenDiscussion,
}: PhysicianProfileViewProps) {
  const { colors } = useTheme();

  return (
    <ApiStatusView
      status={physicianStatus}
      placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
      placeholderSpecificStyles={{
        0: {
          minHeight: 420,
        },
      }}
      placeholderCount={8}
      placeholderContainerStyle={{ paddingHorizontal: 0 }}
      viewStyle={styles.wideView}
    >
      <View style={styles.wideShell}>
        <View style={styles.wideLeftColumn}>
          <View
            style={[
              styles.wideSummaryCard,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            <PhysicianProfileHeader
              physician={physician}
              specColor={specColor}
              isOwnProfile={isOwnProfile}
              isFollowing={isFollowing}
              canBanUser={canBanViewedUser}
              isUserBanned={isViewedUserBanned}
              canBlockUser={canBlockUser}
              isBlocked={isBlocked}
              onMessage={onMessage}
              onBlockToggle={onBlockToggle}
              onReport={onReport}
              onBanUser={onBanUser}
              onFollow={onFollow}
            />
          </View>
        </View>

        <View style={styles.wideRightColumn}>
          <View style={styles.wideRightFixed}>
            <ApiStatusView
              status={physicianStatsStatus}
              placeholderCount={1}
              placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 0 }}
            >
              {physicianStats ? (
                <PhysicianStats stats={physicianStats} />
              ) : null}
            </ApiStatusView>
            <PhysicianBio bio={physician.bio} />
            <PhysicianMemberSince joinedAt={physician.joinedAt} />
            <PhysicianTabs
              activeTab={activeTab}
              casesCount={cases.length}
              discussionsCount={discussions.length}
              onChange={setActiveTab}
            />
          </View>

          <ScrollView
            style={styles.wideRightListScroll}
            showsVerticalScrollIndicator
            scrollBarPadding={16}
            contentContainerStyle={styles.wideRightListScrollContent}
          >
            <PhysicianContent
              activeTab={activeTab}
              cases={cases}
              discussions={discussions}
              onCasePress={onOpenCase}
              onDiscussionPress={onOpenDiscussion}
            />
          </ScrollView>
        </View>
      </View>
    </ApiStatusView>
  );
}

export default PhysicianProfileWide;
