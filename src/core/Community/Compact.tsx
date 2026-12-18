import React, { useRef } from 'react';
import { RefreshControl, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import ApiStatusGroup from '@components/ApiStatusGroup';
import Button from '@components/Button';
import Interactive from '@components/Interactive';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import CommunityDiscussions from '#app/Community/CommunityDiscussions';
import { useContent } from '@src/context/ContentContext';
import ActivePhysiciansSection from '#app/Community/ActivePhysiciansSection';
import useHideOnScroll from '@src/hooks/useHideOnScroll';
import NewDiscussionsPill from '#app/Community/NewDiscussionsPill';
import styles from './styles';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { CommunityScreenData } from './types';

function CommunityCompact({
  tabs,
  discussions,
  physicians,
  search,
  refresh,
  openNewDiscussion,
  newDiscussions,
}: CommunityScreenData) {
  const { colors } = useTheme();
  const { content } = useContent();
  const retry = () => {
    void refresh.onRefresh();
  };

  const fab = useHideOnScroll();
  // eslint-disable-next-line no-restricted-syntax -- Imperative scrollTo is the only way to jump back to the top
  const scrollRef = useRef<ScrollViewRef>(null);

  const showNew = () => {
    newDiscussions.onDismiss();
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <View style={styles.compactRoot}>
      <ScrollView
        ref={scrollRef}
        onScroll={fab.onScroll}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refresh.refreshing}
            onRefresh={() => {
              void refresh.onRefresh();
            }}
            tintColor={colors.primary[500]}
          />
        }
      >
        <ApiStatusGroup onRetry={retry} messageStyle={styles.groupMessage}>
          <View style={styles.searchContainer}>
            <SearchBar
              value={search.query}
              onChangeText={search.onChange}
              placeholder={content('community.searchPlaceholder')}
            />
          </View>

          {physicians.showActive ? (
            <ActivePhysiciansSection
              onRetry={retry}
              physicians={physicians.items}
              physiciansStatus={physicians.status}
              isWide={false}
              onPhysicianPress={physicians.onPress}
              openAllPhysicians={physicians.openAll}
            />
          ) : (
            <View style={styles.physiciansCtaContainer}>
              <Button
                title={content('community.searchPhysicians')}
                variant="outline"
                onPress={physicians.openAll}
                icon={
                  <Ionicons
                    name="medical-outline"
                    size={16}
                    color={colors.primary[400]}
                  />
                }
                iconPosition="left"
                fullWidth
              />
            </View>
          )}

          <TabBar
            tabs={tabs.items}
            activeTab={tabs.active}
            onTabChange={(key: string) =>
              tabs.onChange(key as DiscussionCategoryFilter)
            }
          />

          <ApiStatusView
            status={discussions.status}
            onRetry={retry}
            placeholderItemStyle={{
              minHeight: 220,
              borderRadius: 18,
            }}
            placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
            placeholderListStyle={undefined}
            placeholderGap={Sizes.spacing.sm}
            placeholderCount={2}
          >
            <CommunityDiscussions
              discussions={discussions.items}
              activeTab={tabs.active}
              searchQuery={search.query}
              onClearSearch={() => search.onChange('')}
            />
          </ApiStatusView>
        </ApiStatusGroup>
      </ScrollView>

      <NewDiscussionsPill count={newDiscussions.count} onPress={showNew} />

      <Animated.View
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
          fab.style,
        ]}
      >
        <Interactive
          style={styles.fabInner}
          pressedScale={0.92}
          onPress={openNewDiscussion}
        >
          <Ionicons name="add" size={28} color={colors.text.primary} />
        </Interactive>
      </Animated.View>
    </View>
  );
}

export default CommunityCompact;
