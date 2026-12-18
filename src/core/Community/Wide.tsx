import React, { useRef } from 'react';
import { RefreshControl, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import ApiStatusGroup from '@components/ApiStatusGroup';
import Button from '@components/Button';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import CommunityDiscussions from '#app/Community/CommunityDiscussions';
import { useContent } from '@src/context/ContentContext';
import ActivePhysiciansSection from '#app/Community/ActivePhysiciansSection';
import NewDiscussionsPill from '#app/Community/NewDiscussionsPill';
import styles from './styles';
import type { ScrollViewRef } from '@components/ScrollView/types';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { CommunityScreenData } from './types';

function CommunityWide({
  tabs,
  discussions,
  physicians,
  search,
  refresh,
  newDiscussions,
}: CommunityScreenData) {
  const { colors } = useTheme();
  const retry = () => {
    void refresh.onRefresh();
  };
  const { content } = useContent();
  // eslint-disable-next-line no-restricted-syntax -- Imperative scrollTo is the only way to jump back to the top
  const scrollRef = useRef<ScrollViewRef>(null);

  const showNew = () => {
    newDiscussions.onDismiss();
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <ApiStatusGroup
      style={styles.wideShell}
      onRetry={retry}
      messageStyle={styles.groupMessage}
    >
      <View style={styles.wideSidebar}>
        <View style={styles.searchContainerWide}>
          <SearchBar
            value={search.query}
            onChangeText={search.onChange}
            placeholder={content('community.searchPlaceholder')}
          />
        </View>

        {physicians.showActive ? null : (
          <View style={styles.physiciansCtaContainerWide}>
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
          listOnWide
        />

        {physicians.showActive ? (
          <ActivePhysiciansSection
            onRetry={retry}
            physicians={physicians.items}
            physiciansStatus={physicians.status}
            isWide
            onPhysicianPress={physicians.onPress}
            openAllPhysicians={physicians.openAll}
          />
        ) : null}
      </View>

      <View style={styles.wideScrollWrap}>
        <NewDiscussionsPill count={newDiscussions.count} onPress={showNew} />
        <ScrollView
          ref={scrollRef}
          style={styles.wideScrollView}
          contentContainerStyle={styles.wideScrollContent}
          showsVerticalScrollIndicator={true}
          scrollBarTrackInset={{ bottom: 56 }}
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
          <ApiStatusView
            status={discussions.status}
            onRetry={retry}
            placeholderItemStyle={{
              minHeight: 220,
              borderRadius: 18,
            }}
            placeholderContainerStyle={{
              paddingHorizontal: 0,
            }}
            placeholderListStyle={undefined}
            placeholderGap={Sizes.spacing.sm}
            placeholderCount={2}
            viewStyle={{ width: '100%', flex: 1 }}
          >
            <CommunityDiscussions
              discussions={discussions.items}
              activeTab={tabs.active}
              searchQuery={search.query}
              onClearSearch={() => search.onChange('')}
            />
          </ApiStatusView>
        </ScrollView>
      </View>
    </ApiStatusGroup>
  );
}

export default CommunityWide;
