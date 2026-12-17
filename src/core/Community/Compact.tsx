import React from 'react';
import { RefreshControl, TouchableOpacity, View } from 'react-native';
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
import styles from './styles';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { CommunityScreenData } from './types';

function CommunityCompact({
  tabs,
  discussions,
  physicians,
  search,
  refresh,
  openNewDiscussion,
}: CommunityScreenData) {
  const { colors } = useTheme();
  const { content } = useContent();
  const retry = () => {
    void refresh.onRefresh();
  };

  return (
    <View style={styles.compactRoot}>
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

      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
        ]}
        onPress={openNewDiscussion}
      >
        <Ionicons name="add" size={28} color={colors.text.primary} />
      </TouchableOpacity>
    </View>
  );
}

export default CommunityCompact;
