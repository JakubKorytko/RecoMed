import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { APIStatus } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import CasesList from '#app/Cases/CasesList';
import QuickFilters from '#app/Cases/QuickFilters';
import UrgentCases from '#app/Cases/UrgentCases';
import styles from './styles';
import type { CasesScreenData } from './types';

function CasesCompact({
  headerTitle,
  headerSubtitle,
  searchPlaceholder,
  activeTab,
  setActiveTab,
  tabs,
  searchQuery,
  setSearchQuery,
  activeFilter,
  onFilterChange,
  casesListStatus,
  visibleCases,
  urgentCasesStatus,
  urgentCases,
  refreshing,
  onRefresh,
  onCasePress,
  onUrgentCasesPress,
  userCanCreateCase,
  currentUserId,
  onCreateCase,
}: CasesScreenData) {
  const { colors } = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={headerTitle} subtitle={headerSubtitle} />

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
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={searchPlaceholder}
          />
        </View>

        {urgentCasesStatus !== APIStatus.loading ? (
          <UrgentCases onPress={onUrgentCasesPress} cases={urgentCases} />
        ) : null}

        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        <QuickFilters
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
        />

        <ApiStatusView
          status={casesListStatus}
          placeholderItemStyle={{ minHeight: 190, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
          placeholderCount={3}
        >
          <CasesList
            activeTab={activeTab}
            searchQuery={searchQuery}
            activeFilter={activeFilter}
            onSelect={onCasePress}
            cases={visibleCases}
            canCreateCase={userCanCreateCase}
            currentUserId={currentUserId}
          />
        </ApiStatusView>
      </ScrollView>

      {userCanCreateCase ? (
        <TouchableOpacity
          style={[
            styles.fab,
            {
              backgroundColor: colors.primary[500],
              shadowColor: colors.primary[500],
            },
          ]}
          onPress={onCreateCase}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export default CasesCompact;
