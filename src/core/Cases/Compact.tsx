import { Ionicons } from '@expo/vector-icons';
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
import Sizes from '@src/theme/sizes';
import CasesList from '#app/Cases/CasesList';
import QuickFilters from '#app/Cases/QuickFilters';
import UrgentCases from '#app/Cases/UrgentCases';
import Fab from '@components/Fab';
import { useContent } from '@src/context/ContentContext';
import useHideOnScroll from '@src/hooks/useHideOnScroll';
import styles from './styles';
import type { CasesScreenData } from './types';

function CasesCompact({
  header,
  search,
  tabs,
  filter,
  list,
  urgent,
  refresh,
  onCreateCase,
}: CasesScreenData) {
  const endReached = useEndReached(list.onEndReached);
  const { colors } = useTheme();
  const { content } = useContent();
  const fab = useHideOnScroll();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={header.title} subtitle={header.subtitle} />

      <ScrollView
        onLayout={endReached.onLayout}
        onContentSizeChange={endReached.onContentSizeChange}
        onScroll={(event) => {
          fab.onScroll(event);
          endReached.onScroll(event);
        }}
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
        <View style={styles.searchContainer}>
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
        />

        <QuickFilters
          activeFilter={filter.active}
          onFilterChange={filter.onChange}
        />

        <TagChips tags={list.popularTags} onPress={list.onTagPress} />

        <ApiStatusView
          status={list.status}
          onRetry={list.onRetry}
          placeholderItemStyle={{ minHeight: 190, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
          placeholderCount={3}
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

      {list.canCreateCase ? (
        <Fab
          label={content('home.newCase')}
          onPress={onCreateCase}
          animatedStyle={fab.style}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </Fab>
      ) : null}
    </View>
  );
}

export default CasesCompact;
