import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import PhysicianCard from '@components/PhysicianCard';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import { useAPI } from '@api';
import CommunityDiscussions from '#app/Community/CommunityDiscussions';
import { useContent } from '@src/context/ContentContext';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { APITypes } from '@api';

function CommunityScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<DiscussionCategoryFilter>('all');
  const {
    value: discussions,
    status: discussionsStatus,
    refresh: refetchDiscussions,
  } = useAPI('discussions$getAllDiscussions');
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians');
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { content, contentGroup } = useContent();
  const showActivePhysicians = shouldShowOnlineIndicators();
  const categories = contentGroup('discussions.categories');

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchDiscussions();
    await refetchPhysicians();
    setRefreshing(false);
  };

  const handlePhysicianPress = (physician: APITypes.User.User) => {
    router.push(`/physician/${physician.id}`);
  };

  const discussionItems = discussions ?? [];
  const physicianItems = physicians ?? [];

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('community.title')}
        subtitle={content('community.subtitle')}
        rightAction={{
          icon: 'add-circle-outline',
          onPress: () => router.push('/new-discussion'),
        }}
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
          />
        }
      >
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={content('community.searchPlaceholder')}
          />
        </View>

        {showActivePhysicians ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text
                style={[styles.sectionTitle, { color: colors.text.primary }]}
              >
                {content('community.activePhysicians')}
              </Text>
              <TouchableOpacity onPress={() => router.push('/all-physicians')}>
                <Text
                  style={[styles.seeAllText, { color: colors.primary[500] }]}
                >
                  {content('community.seeAll')}
                </Text>
              </TouchableOpacity>
            </View>
            <ApiStatusView
              status={physiciansStatus}
              placeholderItemStyle={{
                width: 164,
                minHeight: 88,
                borderRadius: 14,
              }}
              placeholderContainerStyle={{
                paddingHorizontal: Sizes.spacing.lg,
              }}
              placeholderListStyle={{ flexDirection: 'row' }}
              placeholderGap={Sizes.spacing.sm}
              placeholderCount={3}
            >
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.physiciansScroll}
              >
                {physicianItems
                  .filter((p) => p.isOnline)
                  .slice(0, 6)
                  .map((physician) => (
                    <PhysicianCard
                      key={physician.id}
                      physician={physician}
                      variant="compact"
                      onPress={() => handlePhysicianPress(physician)}
                    />
                  ))}
              </ScrollView>
            </ApiStatusView>
          </View>
        ) : null}

        {/* Category Tabs */}
        <TabBar
          tabs={Object.entries(categories).map(([key, value]) => ({
            key,
            label: value,
            count:
              key === 'all'
                ? discussionItems.length
                : discussionItems.filter((d) => d.category === key).length,
          }))}
          activeTab={activeTab}
          onTabChange={(key: string) =>
            setActiveTab(key as DiscussionCategoryFilter)
          }
        />

        {/* Discussions */}
        <ApiStatusView
          status={discussionsStatus}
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
            discussions={discussionItems}
            activeTab={activeTab}
            searchQuery={searchQuery}
          />
        </ApiStatusView>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
        ]}
        onPress={() => router.push('/new-discussion')}
      >
        <Ionicons name="add" size={28} color={colors.text.primary} />
      </TouchableOpacity>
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
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
  },
  seeAllText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
  physiciansScroll: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  sortText: {
    ...Typography.label.md,
    color: Colors.text.secondary,
  },
  fab: {
    position: 'absolute',
    bottom: Sizes.spacing.xl,
    right: Sizes.spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    boxShadow: `0px 4px 8px 0px ${Colors.primary[500]}4D`,
  },
});

export default CommunityScreen;
