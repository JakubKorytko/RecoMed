import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Header from '@components/Header';
import SearchBar from '@components/SearchBar';
import ApiStatusView from '@components/ApiStatusView';
import Avatar from '@components/Avatar';
import { useAPI } from '@api';
import type { Refs } from '@src/refs';

type SortOption = Refs['sort']['physician'];

function AllPhysiciansScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const {
    value: physicians,
    status: physiciansStatus,
    refresh: refetchPhysicians,
  } = useAPI('user$getAllPhysicians');
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('reputation');

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchPhysicians();
    setRefreshing(false);
  };

  const safePhysicians = physicians ?? [];

  const filters = contentGroup('physician.all.filters');

  const filteredPhysicians = safePhysicians
    .filter((p) => {
      if (selectedFilter !== 'all' && p.specialization !== selectedFilter)
        return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(query) ||
          p.hospital.toLowerCase().includes(query) ||
          p.specialization.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'reputation':
          return b.reputation - a.reputation;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'online':
          return (b.isOnline ? 1 : 0) - (a.isOnline ? 1 : 0);
        default:
          return 0;
      }
    });

  const onlineCount = filteredPhysicians.filter((p) => p.isOnline).length;

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('physician.all.title')}
        subtitle={content('physician.all.registered', safePhysicians.length)}
        showBack
        onBack={() => router.back()}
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
            placeholder={content('physician.all.searchPlaceholder')}
          />
        </View>

        {/* Online Status */}
        <View style={styles.onlineStatusBar}>
          <View
            style={[
              styles.onlineIndicator,
              { backgroundColor: colors.success },
            ]}
          />
          <Text style={[styles.onlineText, { color: colors.success }]}>
            {content('physician.all.physiciansOnline', onlineCount)}
          </Text>
        </View>

        {/* Specialization Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}
        >
          {(
            [
              'all',
              'cardiology',
              'neurology',
              'oncology',
              'pediatrics',
              'surgery',
              'radiology',
            ] as const
          ).map((key) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.filterChip,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
                selectedFilter === key && {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => setSelectedFilter(key)}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text.secondary },
                  selectedFilter === key && { color: '#FFFFFF' },
                ]}
              >
                {filters[key]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sort Options */}
        <View style={styles.sortContainer}>
          <Text style={[styles.sortLabel, { color: colors.text.tertiary }]}>
            {content('physician.all.sortBy')}
          </Text>
          <View style={styles.sortOptions}>
            <TouchableOpacity
              style={[
                styles.sortButton,
                { backgroundColor: colors.background.secondary },
                sortBy === 'reputation' && {
                  backgroundColor: colors.primary[500] + '20',
                },
              ]}
              onPress={() => setSortBy('reputation')}
            >
              <Ionicons
                name="star-outline"
                size={14}
                color={
                  sortBy === 'reputation'
                    ? colors.primary[500]
                    : colors.text.secondary
                }
              />
              <Text
                style={[
                  styles.sortText,
                  { color: colors.text.secondary },
                  sortBy === 'reputation' && { color: colors.primary[500] },
                ]}
              >
                {content('physician.all.reputation')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.sortButton,
                { backgroundColor: colors.background.secondary },
                sortBy === 'name' && {
                  backgroundColor: colors.primary[500] + '20',
                },
              ]}
              onPress={() => setSortBy('name')}
            >
              <Ionicons
                name="text-outline"
                size={14}
                color={
                  sortBy === 'name'
                    ? colors.primary[500]
                    : colors.text.secondary
                }
              />
              <Text
                style={[
                  styles.sortText,
                  { color: colors.text.secondary },
                  sortBy === 'name' && { color: colors.primary[500] },
                ]}
              >
                {content('physician.all.name')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.sortButton,
                { backgroundColor: colors.background.secondary },
                sortBy === 'online' && {
                  backgroundColor: colors.primary[500] + '20',
                },
              ]}
              onPress={() => setSortBy('online')}
            >
              <Ionicons
                name="radio-button-on-outline"
                size={14}
                color={
                  sortBy === 'online'
                    ? colors.primary[500]
                    : colors.text.secondary
                }
              />
              <Text
                style={[
                  styles.sortText,
                  { color: colors.text.secondary },
                  sortBy === 'online' && { color: colors.primary[500] },
                ]}
              >
                {content('physician.all.online')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Physicians List */}
        <ApiStatusView
          status={physiciansStatus}
          loadingMessage={content('physician.all.loadingPhysicians')}
        >
          <View style={styles.physiciansContainer}>
            {filteredPhysicians.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons
                  name="people-outline"
                  size={48}
                  color={colors.neutral[500]}
                />
                <Text
                  style={[styles.emptyText, { color: colors.text.tertiary }]}
                >
                  {content('physician.all.noPhysiciansFound')}
                </Text>
              </View>
            ) : (
              filteredPhysicians.map((physician) => (
                <TouchableOpacity
                  key={physician.id}
                  style={[
                    styles.physicianCard,
                    {
                      backgroundColor: colors.background.secondary,
                      borderColor: colors.border.default,
                    },
                  ]}
                  onPress={() => router.push(`/physician/${physician.id}`)}
                >
                  <Avatar
                    name={physician.name}
                    uri={physician.avatar}
                    size="lg"
                    isOnline={physician.isOnline}
                    showStatus
                  />
                  <View style={styles.physicianInfo}>
                    <Text
                      style={[
                        styles.physicianName,
                        { color: colors.text.primary },
                      ]}
                    >
                      {physician.name}
                    </Text>
                    <Text
                      style={[
                        styles.physicianSpecialization,
                        { color: colors.primary[500] },
                      ]}
                    >
                      {physician.specialization.charAt(0).toUpperCase() +
                        physician.specialization.slice(1)}
                    </Text>
                    <Text
                      style={[
                        styles.physicianHospital,
                        { color: colors.text.tertiary },
                      ]}
                    >
                      {physician.hospital}
                    </Text>
                  </View>
                  <View style={styles.physicianStats}>
                    <View
                      style={[
                        styles.reputationBadge,
                        { backgroundColor: colors.warning + '15' },
                      ]}
                    >
                      <Ionicons name="star" size={12} color={colors.warning} />
                      <Text
                        style={[
                          styles.reputationText,
                          { color: colors.warning },
                        ]}
                      >
                        {physician.reputation}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={colors.neutral[500]}
                    />
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        </ApiStatusView>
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
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  onlineStatusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
    gap: Sizes.spacing.sm,
  },
  onlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.success,
  },
  onlineText: {
    ...Typography.label.md,
    color: Colors.success,
  },
  filtersScroll: {
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  filterChip: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  filterChipActive: {
    backgroundColor: Colors.primary[500],
    borderColor: Colors.primary[500],
  },
  filterText: {
    ...Typography.label.md,
    color: Colors.text.secondary,
  },
  filterTextActive: {
    color: Colors.text.primary,
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
  },
  sortLabel: {
    ...Typography.label.md,
    color: Colors.text.tertiary,
  },
  sortOptions: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.sm,
    backgroundColor: Colors.background.secondary,
  },
  sortButtonActive: {
    backgroundColor: Colors.primary[500] + '20',
  },
  sortText: {
    ...Typography.label.sm,
    color: Colors.text.secondary,
  },
  sortTextActive: {
    color: Colors.primary[400],
  },
  physiciansContainer: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  physicianCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  physicianInfo: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  physicianName: {
    ...Typography.title.sm,
    color: Colors.text.primary,
  },
  physicianSpecialization: {
    ...Typography.label.md,
    color: Colors.primary[400],
    marginTop: 2,
  },
  physicianHospital: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  physicianStats: {
    alignItems: 'flex-end',
    gap: Sizes.spacing.sm,
  },
  reputationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.warning + '15',
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
    borderRadius: Sizes.borderRadius.full,
  },
  reputationText: {
    ...Typography.label.sm,
    color: Colors.warning,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxl,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.tertiary,
    marginTop: Sizes.spacing.md,
  },
});

export default AllPhysiciansScreen;
