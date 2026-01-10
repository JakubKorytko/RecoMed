import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Header from '@components/Header';
import LoadingSpinner from '@components/LoadingSpinner';
import WelcomeBanner from '#app/Home/WelcomeBanner';
import QuickStats from '#app/Home/QuickStats';
import QuickActions from '#app/Home/QuickActions';
import ActivityFeed from '#app/Home/ActivityFeed';
import { useDataBank } from '@src/context/DataBankContext';
import { useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import type { MedicalCase } from '@src/types/case';
import type { Discussion } from '@src/types/discussion';

const emptyStats = {
  totalPhysicians: 0,
  activeToday: 0,
  totalCases: 0,
  totalDiscussions: 0,
};

function HomeScreen() {
  const router = useRouter();
  const { currentUser } = useDataBank();
  const { colors } = useTheme();
  const { content } = useContent();
  const [refreshing, setRefreshing] = useState(false);
  const [feed, refetchFeedData, isFeedLoading] = useAPI('feed$getFeed', []);
  const [unreadCount, refetchNotifCount, isNotifCountLoading] = useAPI(
    'notifications$getUnreadCount',
  );
  const [communityStats, refetchStats, areStatsLoading] = useAPI(
    'stats$getCommunityStats',
    emptyStats,
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchFeedData();
    await refetchNotifCount();
    await refetchStats();
    setRefreshing(false);
  };

  const handleCasePress = (caseData: MedicalCase) => {
    router.push(`/case/${caseData.id}`);
  };

  const handleDiscussionPress = (discussion: Discussion) => {
    router.push(`/discussion/${discussion.id}`);
  };

  if (areStatsLoading || isFeedLoading || isNotifCountLoading || !currentUser) {
    return <LoadingSpinner fullScreen message={content('home.loadingFeed')} />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('home.title')}
        subtitle={content('home.subtitle')}
        rightActions={[
          {
            icon: 'notifications-outline',
            onPress: () => router.push('/notifications'),
            badge: unreadCount ?? undefined,
          },
          {
            icon: 'search-outline',
            onPress: () => router.push('/drug-lookup'),
          },
        ]}
      />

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
        <WelcomeBanner
          currentUser={currentUser}
          communityStats={communityStats}
        />

        <QuickStats communityStats={communityStats} />

        <QuickActions
          onNewCase={() => router.push('/new-case')}
          onNewDiscussion={() => router.push('/new-discussion')}
          onDrugLookup={() => router.push('/drug-lookup')}
        />

        <ActivityFeed
          feed={
            feed.filter(
              (item) => item.type === 'case' || item.type === 'discussion',
            ) as Extract<
              (typeof feed)[number],
              { type: 'case' | 'discussion' }
            >[]
          }
          onCasePress={handleCasePress}
          onDiscussionPress={handleDiscussionPress}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxl,
  },
});

export default HomeScreen;
