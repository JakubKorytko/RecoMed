import React from 'react';
import { ScrollView } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import PhysicianBio from '#app/PhysicianProfile/PhysicianBio';
import PhysicianContent from '#app/PhysicianProfile/PhysicianContent';
import PhysicianMemberSince from '#app/PhysicianProfile/PhysicianMemberSince';
import PhysicianProfileHeader from '#app/PhysicianProfile/PhysicianProfileHeader';
import PhysicianStats from '#app/PhysicianProfile/PhysicianStats';
import PhysicianTabs from '#app/PhysicianProfile/PhysicianTabs';
import styles from './styles';
import type { PhysicianProfileViewProps } from './types';

function PhysicianProfileCompact({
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
  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <ApiStatusView
        status={physicianStatus}
        placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
        placeholderSpecificStyles={{
          0: {
            minHeight: 420,
          },
        }}
        placeholderCount={8}
        placeholderContainerStyle={undefined}
      >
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
            onMessage={onMessage}
            onBlockToggle={onBlockToggle}
            onReport={onReport}
            onBanUser={onBanUser}
            onFollow={onFollow}
          />
          <ApiStatusView
            status={physicianStatsStatus}
            placeholderCount={1}
            placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
            placeholderContainerStyle={{ paddingHorizontal: 0 }}
          >
            {physicianStats ? <PhysicianStats stats={physicianStats} /> : null}
          </ApiStatusView>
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
            onCasePress={onOpenCase}
            onDiscussionPress={onOpenDiscussion}
          />
        </>
      </ApiStatusView>
    </ScrollView>
  );
}

export default PhysicianProfileCompact;
