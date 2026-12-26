import React from 'react';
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
import styles from './styles';
import type { PhysicianProfileViewProps } from './types';

function PhysicianProfileCompact({
  profile,
  content,
  relation,
  actions,
}: PhysicianProfileViewProps) {
  const endReached = useEndReached(content.onEndReached);
  const play = useCascadeOnce('physician-profile');

  return (
    <ScrollView
      style={styles.scrollView}
      {...endReached}
      contentContainerStyle={styles.scrollContent}
    >
      <ApiStatusView
        status={profile.status}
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
          <Reveal index={0} play={play}>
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
          </Reveal>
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
          <PhysicianTabs
            activeTab={content.activeTab}
            casesCount={content.casesTotal}
            discussionsCount={content.discussionsTotal}
            onChange={content.setActiveTab}
          />
          <PhysicianContent
            activeTab={content.activeTab}
            cases={content.cases}
            discussions={content.discussions}
            onCasePress={content.onOpenCase}
            onDiscussionPress={content.onOpenDiscussion}
          />
        </>
      </ApiStatusView>
    </ScrollView>
  );
}

export default PhysicianProfileCompact;
