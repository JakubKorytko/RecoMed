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
import DrugLookupPanel from '#app/DrugLookup/DrugLookupPanel';
import InteractionCheckerCard from '#app/DrugLookup/InteractionCheckerCard';
import InteractionCheckerPanel from '#app/InteractionChecker/InteractionCheckerPanel';
import styles from './styles';
import type React from 'react';
import type { HomeData } from './types';

function HomeWide({ refresh, feed, stats, user, wide, actions }: HomeData) {
  const { colors } = useTheme();

  const retry = () => {
    void refresh.onRefresh();
  };

  let wideRightContent: React.ReactNode;
  if (wide.panel === 'drugLookup') {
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
          onBack={() => wide.setTool('feed')}
          onOpenInteractionChecker={() => wide.setTool('interactionChecker')}
        />
      </View>
    );
  } else if (wide.panel === 'interactionChecker') {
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
          onBack={() => wide.setTool('drugLookup')}
        />
      </View>
    );
  } else {
    wideRightContent = (
      <ScrollView
        style={styles.feedScroll}
        showsVerticalScrollIndicator={true}
        scrollBarTrackInset={{ bottom: 56 }}
        contentContainerStyle={styles.feedScrollContent}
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
        <ApiStatusView
          onRetry={retry}
          status={feed.status}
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
      </ScrollView>
    );
  }

  return (
    <View style={styles.wideShell}>
      <ApiStatusGroup
        style={[styles.contentInner, styles.contentInnerWide]}
        onRetry={retry}
        messageStyle={styles.groupMessage}
      >
        <View style={[styles.layout, styles.layoutWide]}>
          <ScrollView
            style={styles.primaryColumn}
            contentContainerStyle={styles.primaryColumnContent}
          >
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
                <InteractionCheckerCard
                  onPress={() => {
                    wide.setTool('interactionChecker');
                  }}
                  style={styles.interactionPromoCard}
                />
              </View>
            ) : null}

            <GetStartedCard />

            <GetAppBanner />
          </ScrollView>

          <View style={styles.secondaryColumn}>{wideRightContent}</View>
        </View>
      </ApiStatusGroup>
    </View>
  );
}

export default HomeWide;
