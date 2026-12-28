import React from 'react';
import { RefreshControl, View } from 'react-native';
import GetAppBanner from '@src/demo/GetAppBanner';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import ApiStatusGroup from '@components/ApiStatusGroup';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import ActivityFeed from '#app/Home/ActivityFeed';
import WelcomeBanner from '#app/Home/WelcomeBanner';
import QuickStats from '#app/Home/QuickStats';
import QuickActions from '#app/Home/QuickActions';
import GetStartedCard from '#app/Home/GetStartedCard';
import InteractionCheckerCard from '#app/DrugLookup/InteractionCheckerCard';
import styles from './styles';
import type { HomeData } from './types';

function HomeCompact({ refresh, feed, stats, user, actions }: HomeData) {
  const { colors } = useTheme();

  const retry = () => {
    void refresh.onRefresh();
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={refresh.refreshing}
          onRefresh={() => {
            void refresh.onRefresh();
          }}
          tintColor={colors.primary[500]}
          colors={[colors.primary[500]]}
        />
      }
    >
      <ApiStatusGroup onRetry={retry} messageStyle={styles.groupMessage}>
        {user.session ? (
          <ApiStatusView
            onRetry={retry}
            status={stats.status}
            placeholderItemStyle={{
              minHeight: 140,
              borderRadius: 18,
            }}
            placeholderContainerStyle={{
              paddingHorizontal: Sizes.spacing.lg,
            }}
          >
            <WelcomeBanner
              currentUser={user.session}
              communityStats={stats.community}
            />
          </ApiStatusView>
        ) : (
          <ApiStatusView
            onRetry={retry}
            status={user.status}
            placeholderItemStyle={{
              minHeight: 140,
              borderRadius: 18,
            }}
            placeholderContainerStyle={{
              paddingHorizontal: Sizes.spacing.lg,
            }}
          />
        )}

        <ApiStatusView
          onRetry={retry}
          status={stats.status}
          placeholderItemStyle={{ minHeight: 120, borderRadius: 18, flex: 1 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
          placeholderListStyle={{ flexDirection: 'row' }}
          placeholderGap={Sizes.spacing.sm}
          placeholderCount={3}
        >
          <QuickStats communityStats={stats.community} />
        </ApiStatusView>

        {user.session ? (
          <QuickActions
            showNewCase={user.canCreateCase}
            onNewCase={actions.goToNewCase}
            onNewDiscussion={actions.goToNewDiscussion}
            onDrugLookup={actions.openDrugLookup}
          />
        ) : (
          <ApiStatusView
            onRetry={retry}
            status={user.status}
            placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
            placeholderContainerStyle={{
              paddingHorizontal: Sizes.spacing.lg,
            }}
          />
        )}

        {user.session ? (
          <View style={styles.interactionPromoWrap}>
            <InteractionCheckerCard style={styles.interactionPromoCard} />
          </View>
        ) : null}

        <GetStartedCard />

        <GetAppBanner />

        <ApiStatusView
          onRetry={retry}
          status={feed.status}
          placeholderItemStyle={{ minHeight: 230, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
          placeholderCount={2}
        >
          <ActivityFeed
            feed={feed.items.filter(
              (item) => item.type === 'case' || item.type === 'discussion',
            )}
            onCasePress={feed.onCasePress}
            onDiscussionPress={feed.onDiscussionPress}
            onSeeAllCases={actions.openCases}
            onSeeAllDiscussions={actions.openCommunity}
            canCreateCase={user.canCreateCase}
          />
        </ApiStatusView>
      </ApiStatusGroup>
    </ScrollView>
  );
}

export default HomeCompact;
