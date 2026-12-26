import React from 'react';
import { View } from 'react-native';
import useEndReached from '@src/hooks/useEndReached';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import PhysicianBio from '#app/PhysicianProfile/PhysicianBio';
import PhysicianContent from '#app/PhysicianProfile/PhysicianContent';
import PhysicianMemberSince from '#app/PhysicianProfile/PhysicianMemberSince';
import PhysicianProfileHeader from '#app/PhysicianProfile/PhysicianProfileHeader';
import PhysicianStats from '#app/PhysicianProfile/PhysicianStats';
import PhysicianTabs from '#app/PhysicianProfile/PhysicianTabs';
import Reveal from '@components/Reveal';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { PhysicianProfileViewProps } from './types';

function PhysicianProfileWide({
  profile,
  content,
  relation,
  actions,
}: PhysicianProfileViewProps) {
  const endReached = useEndReached(content.onEndReached);
  const { colors } = useTheme();
  const play = useCascadeOnce('physician-profile');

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
          <Reveal index={0} play={play}>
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
          </Reveal>
        </View>

        <View style={styles.wideRightColumn}>
          <View style={styles.wideRightFixed}>
            <ApiStatusView
              status={profile.statsStatus}
              placeholderCount={1}
              placeholderItemStyle={{ minHeight: 96, borderRadius: 18 }}
              placeholderContainerStyle={{ paddingHorizontal: 0 }}
            >
              {profile.stats ? (
                <Reveal index={1} play={play}>
                  <PhysicianStats stats={profile.stats} />
                </Reveal>
              ) : null}
            </ApiStatusView>
            <Reveal index={2} play={play}>
              <PhysicianBio bio={profile.physician.bio} />
            </Reveal>
            <PhysicianMemberSince joinedAt={profile.physician.joinedAt} />
            <Reveal index={3} play={play}>
              <PhysicianTabs
                activeTab={content.activeTab}
                casesCount={content.casesTotal}
                discussionsCount={content.discussionsTotal}
                onChange={content.setActiveTab}
              />
            </Reveal>
          </View>

          <ScrollView
            style={styles.wideRightListScroll}
            {...endReached}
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
