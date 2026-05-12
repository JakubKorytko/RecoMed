import { useLocalSearchParams, usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import WelcomeBanner from '#app/Home/WelcomeBanner';
import QuickStats from '#app/Home/QuickStats';
import QuickActions from '#app/Home/QuickActions';
import ActivityFeed from '#app/Home/ActivityFeed';
import DrugLookupPanel from '#app/DrugLookup/DrugLookupPanel';
import InteractionCheckerCard from '#app/DrugLookup/InteractionCheckerCard';
import InteractionCheckerPanel from '#app/InteractionChecker/InteractionCheckerPanel';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useDataBank } from '@src/context/DataBankContext';
import { useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import canCreateMedicalCase from '@src/utils/userCapabilities';
import type { APITypes } from '@api';

const emptyStats = {
  totalPhysicians: 0,
  activeToday: 0,
  totalCases: 0,
  totalDiscussions: 0,
} as const satisfies APITypes.Stats.CommunityStats;

function HomeScreen() {
  const pathname = usePathname();
  const router = useRouter();
  const { tool } = useLocalSearchParams<{ tool?: string | string[] }>();
  const { isWide } = useResponsiveLayout();
  const { currentUser, currentUserStatus } = useDataBank();
  const { colors } = useTheme();
  const { content } = useContent();
  const [refreshing, setRefreshing] = useState(false);
  const getWidePanelFromTool = () => {
    const toolValue = typeof tool === 'string' ? tool : tool?.[0];
    if (toolValue === 'drug-lookup') return 'drugLookup' as const;
    if (toolValue === 'interaction-checker')
      return 'interactionChecker' as const;
    return 'feed' as const;
  };
  const [widePanel, setWidePanel] = useState<
    'feed' | 'drugLookup' | 'interactionChecker'
  >(getWidePanelFromTool);
  const {
    value: feed,
    status: feedStatus,
    refresh: refetchFeedData,
  } = useAPI('feed$getFeed', { placeholder: [] });
  const {
    value: communityStats,
    status: statsStatus,
    refresh: refetchStats,
  } = useAPI('stats$getCommunityStats', { placeholder: emptyStats });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchFeedData();
    await refetchStats();
    setRefreshing(false);
  };

  useEffect(() => {
    const onHomeRoute = pathname === '/' || pathname === '/(tabs)';
    if (!onHomeRoute) {
      return;
    }
    void refetchFeedData();
    void refetchStats();
  }, [pathname, refetchFeedData, refetchStats]);

  useEffect(() => {
    if (!isWide) {
      setWidePanel('feed');
    }
  }, [isWide]);

  useEffect(() => {
    const nextPanel = getWidePanelFromTool();
    if (isWide) {
      setWidePanel(nextPanel);
    } else if (nextPanel !== 'feed') {
      setWidePanel('feed');
    }
  }, [isWide, tool]);

  const setWideTool = (
    nextPanel: 'feed' | 'drugLookup' | 'interactionChecker',
  ) => {
    setWidePanel(nextPanel);

    if (nextPanel === 'feed') {
      router.replace('/(tabs)');
      return;
    }

    router.replace({
      pathname: '/(tabs)',
      params: {
        tool:
          nextPanel === 'drugLookup' ? 'drug-lookup' : 'interaction-checker',
      },
    });
  };

  const handleCasePress = (caseData: APITypes.Cases.MedicalCase) => {
    router.push(`/case/${caseData.id}`);
  };

  const handleDiscussionPress = (
    discussion: APITypes.Discussions.Discussion,
  ) => {
    router.push(`/discussion/${discussion.id}`);
  };

  const safeUser = currentUser;
  const userStatus = currentUserStatus;
  const userCanCreateCase = canCreateMedicalCase(safeUser?.role);
  let wideRightContent: React.ReactNode = null;
  if (widePanel === 'drugLookup') {
    wideRightContent = (
      <View
        style={[
          styles.toolPanel,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <DrugLookupPanel
          embedded
          onBack={() => setWideTool('feed')}
          onOpenInteractionChecker={() => setWideTool('interactionChecker')}
        />
      </View>
    );
  } else if (widePanel === 'interactionChecker') {
    wideRightContent = (
      <View
        style={[
          styles.toolPanel,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <InteractionCheckerPanel
          embedded
          onBack={() => setWideTool('drugLookup')}
        />
      </View>
    );
  } else {
    wideRightContent = (
      <ScrollView
        style={styles.feedScroll}
        contentContainerStyle={styles.feedScrollContent}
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
        <ApiStatusView
          status={feedStatus}
          placeholderItemStyle={{
            minHeight: 230,
            borderRadius: 18,
          }}
          placeholderContainerStyle={{
            paddingHorizontal: Sizes.spacing.lg,
          }}
          viewStyle={{ flex: 1, width: '100%' }}
          placeholderCount={2}
        >
          <ActivityFeed
            feed={feed.filter(
              (item) => item.type === 'case' || item.type === 'discussion',
            )}
            onCasePress={handleCasePress}
            onDiscussionPress={handleDiscussionPress}
            onSeeAll={() => router.push('/(tabs)/community')}
            canCreateCase={userCanCreateCase}
          />
        </ApiStatusView>
      </ScrollView>
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('home.title')}
        subtitle={content('home.subtitle')}
      />

      {isWide ? (
        <View style={styles.wideShell}>
          <View style={[styles.contentInner, styles.contentInnerWide]}>
            <View style={[styles.layout, styles.layoutWide]}>
              <View style={styles.primaryColumn}>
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
                  placeholderItemStyle={{
                    minHeight: 120,
                    borderRadius: 18,
                    flex: 1,
                  }}
                  placeholderContainerStyle={{
                    paddingHorizontal: Sizes.spacing.lg,
                  }}
                  placeholderListStyle={{ flexDirection: 'row' }}
                  placeholderGap={Sizes.spacing.sm}
                  placeholderCount={3}
                >
                  <QuickStats communityStats={communityStats} />
                </ApiStatusView>

                {safeUser ? (
                  <QuickActions
                    showNewCase={userCanCreateCase}
                    onNewCase={() => router.push('/case/new')}
                    onNewDiscussion={() => router.push('/discussion/new')}
                    onDrugLookup={() => {
                      setWideTool('drugLookup');
                    }}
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

                {safeUser ? (
                  <View style={styles.interactionPromoWrap}>
                    <InteractionCheckerCard
                      onPress={() => {
                        setWideTool('interactionChecker');
                      }}
                      style={styles.interactionPromoCard}
                    />
                  </View>
                ) : null}
              </View>

              <View style={styles.secondaryColumn}>{wideRightContent}</View>
            </View>
          </View>
        </View>
      ) : (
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
              onNewCase={() => router.push('/case/new')}
              onNewDiscussion={() => router.push('/discussion/new')}
              onDrugLookup={() => router.push('/tools/drug-lookup')}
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
              onSeeAll={() => router.push('/(tabs)/community')}
              canCreateCase={userCanCreateCase}
            />
          </ApiStatusView>
        </ScrollView>
      )}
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
  contentInner: {
    width: '100%',
    paddingHorizontal: Sizes.spacing.lg,
  },
  wideShell: {
    flex: 1,
  },
  contentInnerWide: {
    flex: 1,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
    minHeight: 0,
  },
  layout: {
    width: '100%',
  },
  layoutWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Sizes.spacing.xxxl,
    flex: 1,
    minHeight: 0,
  },
  primaryColumn: {
    width: 400,
    flexShrink: 0,
    minWidth: 0,
    gap: Sizes.spacing.lg,
    alignSelf: 'flex-start',
  },
  interactionPromoWrap: {
    marginTop: Sizes.spacing.sm,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 520,
  },
  interactionPromoCard: {
    marginBottom: 0,
    width: '100%',
    maxWidth: 520,
    padding: Sizes.spacing.lg,
  },
  secondaryColumn: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  toolPanel: {
    flex: 1,
    minHeight: 0,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: Sizes.spacing.xxxl,
  },
  feedScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  feedScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
});

export default HomeScreen;
