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
import Button from '@components/Button';
import PhysicianCard from '@components/PhysicianCard';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useAPI } from '@api';
import CommunityDiscussions from '#app/Community/CommunityDiscussions';
import { useContent } from '@src/context/ContentContext';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { APITypes } from '@api';

function CommunityScreen() {
  const router = useRouter();
  const { isWide } = useResponsiveLayout();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<DiscussionCategoryFilter>('all');
  const {
    value: discussions,
    status: discussionsStatus,
    refresh: refetchDiscussions,
  } = useAPI('discussions$getAllDiscussions', {
    placeholder: [],
  });
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians', {
    placeholder: [],
  });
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
    router.push(`/physicians/${physician.id}`);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('community.title')}
        subtitle={content('community.subtitle')}
      />

      {isWide ? (
        <View style={styles.wideShell}>
          <View style={styles.wideSidebar}>
            <View style={styles.searchContainerWide}>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder={content('community.searchPlaceholder')}
              />
            </View>

            {showActivePhysicians ? null : (
              <View style={styles.physiciansCtaContainerWide}>
                <Button
                  title={content('community.searchPhysicians')}
                  onPress={() => router.push('/physicians/all')}
                  icon={
                    <Ionicons
                      name="medical-outline"
                      size={16}
                      color="#FFFFFF"
                    />
                  }
                  iconPosition="left"
                  fullWidth
                />
              </View>
            )}

            <TabBar
              tabs={Object.entries(categories).map(([key, value]) => ({
                key,
                label: value,
                count:
                  key === 'all'
                    ? discussions.length
                    : discussions.filter((d) => d.category === key).length,
              }))}
              activeTab={activeTab}
              onTabChange={(key: string) =>
                setActiveTab(key as DiscussionCategoryFilter)
              }
              wrapOnWide
            />

            {showActivePhysicians ? (
              <View style={styles.sectionWide}>
                <View style={[styles.sectionHeader, styles.sectionHeaderWide]}>
                  <Text
                    style={[
                      styles.sectionTitle,
                      { color: colors.text.primary },
                    ]}
                  >
                    {content('community.activePhysicians')}
                  </Text>
                  <TouchableOpacity
                    onPress={() => router.push('/physicians/all')}
                  >
                    <Text
                      style={[
                        styles.seeAllText,
                        { color: colors.primary[500] },
                      ]}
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
                    paddingHorizontal: 0,
                  }}
                  placeholderListStyle={{ flexDirection: 'row' }}
                  placeholderGap={Sizes.spacing.sm}
                  placeholderCount={3}
                >
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={[
                      styles.physiciansScroll,
                      styles.physiciansScrollWide,
                    ]}
                  >
                    {physicians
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
          </View>

          <ScrollView
            style={styles.wideScrollView}
            contentContainerStyle={styles.wideScrollContent}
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
            <ApiStatusView
              status={discussionsStatus}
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
                discussions={discussions}
                activeTab={activeTab}
                searchQuery={searchQuery}
              />
            </ApiStatusView>
          </ScrollView>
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
                <TouchableOpacity
                  onPress={() => router.push('/physicians/all')}
                >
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
                  {physicians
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
          ) : (
            <View style={styles.physiciansCtaContainer}>
              <Button
                title={content('community.searchPhysicians')}
                onPress={() => router.push('/physicians/all')}
                icon={
                  <Ionicons name="medical-outline" size={16} color="#FFFFFF" />
                }
                iconPosition="left"
                fullWidth
              />
            </View>
          )}

          <TabBar
            tabs={Object.entries(categories).map(([key, value]) => ({
              key,
              label: value,
              count:
                key === 'all'
                  ? discussions.length
                  : discussions.filter((d) => d.category === key).length,
            }))}
            activeTab={activeTab}
            onTabChange={(key: string) =>
              setActiveTab(key as DiscussionCategoryFilter)
            }
          />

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
              discussions={discussions}
              activeTab={activeTab}
              searchQuery={searchQuery}
            />
          </ApiStatusView>
        </ScrollView>
      )}

      {/* Floating Action Button */}
      {!isWide ? (
        <TouchableOpacity
          style={[
            styles.fab,
            {
              backgroundColor: colors.primary[500],
              shadowColor: colors.primary[500],
            },
          ]}
          onPress={() => router.push('/discussion/new')}
        >
          <Ionicons name="add" size={28} color={colors.text.primary} />
        </TouchableOpacity>
      ) : null}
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
  sectionHeaderWide: {
    paddingHorizontal: 0,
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
  physiciansScrollWide: {
    paddingHorizontal: 0,
  },
  wideShell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 0,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
    gap: Sizes.spacing.xxxl,
  },
  wideSidebar: {
    width: 360,
    flexShrink: 0,
    gap: Sizes.spacing.md,
    alignSelf: 'flex-start',
  },
  searchContainerWide: {
    paddingVertical: Sizes.spacing.sm,
  },
  sectionWide: {
    marginBottom: Sizes.spacing.lg,
  },
  physiciansCtaContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  physiciansCtaContainerWide: {
    paddingHorizontal: 0,
    width: '100%',
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  wideScrollView: {
    flex: 1,
    minHeight: 0,
  },
  wideScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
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
  fabWide: {
    left: Sizes.spacing.xxxl,
    right: 'auto',
  },
});

export default CommunityScreen;
