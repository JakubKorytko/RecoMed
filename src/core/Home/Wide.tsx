import { RefreshControl, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import ActivityFeed from '#app/Home/ActivityFeed';
import WelcomeBanner from '#app/Home/WelcomeBanner';
import QuickStats from '#app/Home/QuickStats';
import QuickActions from '#app/Home/QuickActions';
import DrugLookupPanel from '#app/DrugLookup/DrugLookupPanel';
import InteractionCheckerCard from '#app/DrugLookup/InteractionCheckerCard';
import InteractionCheckerPanel from '#app/InteractionChecker/InteractionCheckerPanel';
import styles from './styles';
import type React from 'react';
import type { HomeData } from './types';

function HomeWide({
  refreshing,
  onRefresh,
  feed,
  feedStatus,
  communityStats,
  statsStatus,
  safeUser,
  userStatus,
  userCanCreateCase,
  widePanel,
  setWideTool,
  openDrugLookup,
  openCommunity,
  goToNewCase,
  goToNewDiscussion,
  handleCasePress,
  handleDiscussionPress,
}: HomeData) {
  const { colors } = useTheme();

  let wideRightContent: React.ReactNode;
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
        showsVerticalScrollIndicator={true}
        scrollBarTrackInset={{ bottom: 56 }}
        contentContainerStyle={styles.feedScrollContent}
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
            onSeeAll={openCommunity}
            canCreateCase={userCanCreateCase}
          />
        </ApiStatusView>
      </ScrollView>
    );
  }

  return (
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
  );
}

export default HomeWide;
