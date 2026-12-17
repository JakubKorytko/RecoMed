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
  profile,
  content,
  relation,
  actions,
}: PhysicianProfileViewProps) {
  const { colors } = useTheme();

  return (
    <ApiStatusView
      status={profile.status}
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
              physician={profile.physician}
              specColor={profile.specColor}
              isOwnProfile={relation.isOwnProfile}
              isFollowing={relation.isFollowing}
              canBanUser={relation.canBanViewedUser}
              isUserBanned={relation.isViewedUserBanned}
              canBlockUser={relation.canBlockUser}
              isBlocked={relation.isBlocked}
              onMessage={actions.onMessage}
              onBlockToggle={actions.onBlockToggle}
              onReport={actions.onReport}
              onBanUser={actions.onBanUser}
              onFollow={actions.onFollow}
            />
          </View>
        </View>

        <View style={styles.wideRightColumn}>
          <View style={styles.wideRightFixed}>
            <ApiStatusView
              status={profile.statsStatus}
              placeholderCount={1}
              placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 0 }}
            >
              {profile.stats ? <PhysicianStats stats={profile.stats} /> : null}
            </ApiStatusView>
            <PhysicianBio bio={profile.physician.bio} />
            <PhysicianMemberSince joinedAt={profile.physician.joinedAt} />
            <PhysicianTabs
              activeTab={content.activeTab}
              casesCount={content.cases.length}
              discussionsCount={content.discussions.length}
              onChange={content.setActiveTab}
            />
          </View>

          <ScrollView
            style={styles.wideRightListScroll}
            showsVerticalScrollIndicator
            scrollBarPadding={16}
            contentContainerStyle={styles.wideRightListScrollContent}
          >
            <PhysicianContent
              activeTab={content.activeTab}
              cases={content.cases}
              discussions={content.discussions}
              onCasePress={content.onOpenCase}
              onDiscussionPress={content.onOpenDiscussion}
            />
          </ScrollView>
        </View>
      </View>
    </ApiStatusView>
  );
}

export default PhysicianProfileWide;
