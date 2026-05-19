import React from 'react';
import { RefreshControl, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { APIStatus } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import { useTheme } from '@src/context/ThemeContext';
import CasesList from '#app/Cases/CasesList';
import QuickFilters from '#app/Cases/QuickFilters';
import UrgentCases from '#app/Cases/UrgentCases';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { CasesScreenData } from './types';

function CasesWide({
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
}: CasesScreenData) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={headerTitle} subtitle={headerSubtitle} />

      <View style={styles.wideShell}>
        <View style={styles.wideSidebar}>
          <View style={styles.searchContainerWide}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={searchPlaceholder}
            />
          </View>

          {urgentCasesStatus !== APIStatus.loading ? (
            <UrgentCases onPress={onUrgentCasesPress} cases={urgentCases} />
          ) : null}

          <TabBar
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            wrapOnWide
          />

          <QuickFilters
            activeFilter={activeFilter}
            onFilterChange={onFilterChange}
          />
        </View>

        <ScrollView
          style={styles.wideScrollView}
          showsVerticalScrollIndicator={isWide}
          scrollBarTrackInset={{ bottom: 56 }}
          contentContainerStyle={styles.wideScrollContent}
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
            status={casesListStatus}
            placeholderItemStyle={{ minHeight: 190, borderRadius: 18 }}
            placeholderContainerStyle={{
              paddingHorizontal: 0,
            }}
            placeholderCount={3}
            viewStyle={{ width: '100%', flex: 1 }}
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
      </View>
    </View>
  );
}

export default CasesWide;
