import React from 'react';
import { RefreshControl, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { APIStatus } from '@api';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import TagChips from '@components/TagChips';
import useEndReached from '@src/hooks/useEndReached';
import { useTheme } from '@src/context/ThemeContext';
import CasesList from '#app/Cases/CasesList';
import QuickFilters from '#app/Cases/QuickFilters';
import UrgentCases from '#app/Cases/UrgentCases';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { CasesScreenData } from './types';

function CasesWide({
  header,
  search,
  tabs,
  filter,
  list,
  urgent,
  refresh,
}: CasesScreenData) {
  const endReached = useEndReached(list.onEndReached);
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={header.title} subtitle={header.subtitle} />

      <View style={styles.wideShell}>
        <View style={styles.wideSidebar}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.wideSidebarContent}
          >
            <View style={styles.searchContainerWide}>
              <SearchBar
                value={search.query}
                onChangeText={search.onChange}
                placeholder={search.placeholder}
              />
            </View>

            {urgent.status !== APIStatus.loading ? (
              <UrgentCases onPress={urgent.onPress} cases={urgent.cases} />
            ) : null}

            <TabBar
              tabs={tabs.items}
              activeTab={tabs.active}
              onTabChange={tabs.onChange}
              listOnWide
            />

            <QuickFilters
              activeFilter={filter.active}
              onFilterChange={filter.onChange}
            />

            <TagChips tags={list.popularTags} onPress={list.onTagPress} />
          </ScrollView>
        </View>

        <ScrollView
          style={styles.wideScrollView}
          {...endReached}
          showsVerticalScrollIndicator={isWide}
          scrollBarTrackInset={{ bottom: 56 }}
          contentContainerStyle={styles.wideScrollContent}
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
            status={list.status}
            onRetry={list.onRetry}
            placeholderItemStyle={{ minHeight: 190, borderRadius: 18 }}
            placeholderContainerStyle={{
              paddingHorizontal: 0,
            }}
            placeholderCount={3}
            viewStyle={{ width: '100%', flex: 1 }}
          >
            <CasesList
              activeTab={tabs.active}
              searchQuery={search.query}
              onSelect={list.onCasePress}
              cases={list.cases}
              canCreateCase={list.canCreateCase}
              activeTabLabel={list.activeTabLabel}
              onClearSearch={list.onClearSearch}
              onShowAll={list.onShowAll}
            />
          </ApiStatusView>
        </ScrollView>
      </View>
    </View>
  );
}

export default CasesWide;
