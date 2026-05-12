import React from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import ActivityFeed from '#app/Home/ActivityFeed';
import WelcomeBanner from '#app/Home/WelcomeBanner';
import QuickStats from '#app/Home/QuickStats';
import QuickActions from '#app/Home/QuickActions';
import styles from './styles';
import type { HomeData } from './types';

function HomeCompact({
  refreshing,
  onRefresh,
  feed,
  feedStatus,
  communityStats,
  statsStatus,
  safeUser,
  userStatus,
  userCanCreateCase,
  openDrugLookup,
  openCommunity,
  goToNewCase,
  goToNewDiscussion,
  handleCasePress,
  handleDiscussionPress,
}: HomeData) {
  const { colors } = useTheme();

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            void onRefresh();
          }}
          tintColor={colors.primary[500]}
          colors={[colors.primary[500]]}
        />
      }
    >
      {safeUser ? (
        <ApiStatusView
          status={statsStatus}
          placeholderItemStyle={{
            minHeight: 140,
            borderRadius: 18,
            backgroundColor: '#0D9488',
            borderColor: '#14B8A6',
          }}
          placeholderBarColor="#5EEAD4"
          placeholderContainerStyle={{
            paddingHorizontal: Sizes.spacing.lg,
          }}
        >
          <WelcomeBanner
            currentUser={safeUser}
            communityStats={communityStats}
          />
        </ApiStatusView>
      ) : (
        <ApiStatusView
          status={userStatus}
          placeholderItemStyle={{
            minHeight: 140,
            borderRadius: 18,
            backgroundColor: '#0D9488',
            borderColor: '#14B8A6',
          }}
          placeholderBarColor="#5EEAD4"
          placeholderContainerStyle={{
            paddingHorizontal: Sizes.spacing.lg,
          }}
        />
      )}

      <ApiStatusView
        status={statsStatus}
        placeholderItemStyle={{ minHeight: 120, borderRadius: 18, flex: 1 }}
        placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        placeholderListStyle={{ flexDirection: 'row' }}
        placeholderGap={Sizes.spacing.sm}
        placeholderCount={3}
      >
        <QuickStats communityStats={communityStats} />
      </ApiStatusView>

      {safeUser ? (
        <QuickActions
          showNewCase={userCanCreateCase}
          onNewCase={goToNewCase}
          onNewDiscussion={goToNewDiscussion}
          onDrugLookup={openDrugLookup}
        />
      ) : (
        <ApiStatusView
          status={userStatus}
          placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
          placeholderContainerStyle={{
            paddingHorizontal: Sizes.spacing.lg,
          }}
        />
      )}

      <ApiStatusView
        status={feedStatus}
        placeholderItemStyle={{ minHeight: 230, borderRadius: 18 }}
        placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        placeholderCount={2}
      >
        <ActivityFeed
          feed={feed.filter(
            (item) => item.type === 'case' || item.type === 'discussion',
          )}
          onCasePress={handleCasePress}
          onDiscussionPress={handleDiscussionPress}
          onSeeAll={openCommunity}
          canCreateCase={userCanCreateCase}
        />
      </ApiStatusView>
    </ScrollView>
  );
}

export default HomeCompact;
