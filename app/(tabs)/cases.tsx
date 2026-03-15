import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import CasesList from '#app/Cases/CasesList';
import UrgentCases from '#app/Cases/UrgentCases';
import QuickFilters from '#app/Cases/QuickFilters';
import { APIStatus, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import type { APITypes } from '@api';
import type { SortFilter } from '@src/types/filters';

function CasesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const [activeTab, setActiveTab] = useState('all');
  const {
    value: cases,
    status: casesStatus,
    refresh: refetchCases,
  } = useAPI('cases$getAllCases');
  const {
    value: myCases,
    status: myCasesStatus,
    refresh: refetchMyCases,
  } = useAPI('cases$getMyCases');
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SortFilter>('latest');

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchCases();
    await refetchMyCases();
    setRefreshing(false);
  };

  const handleCasePress = (caseData: APITypes.Cases.MedicalCase) => {
    router.push(`/case/${caseData.id}`);
  };

  const tabs = Object.entries({
    ...contentGroup('cases.status'),
    ...contentGroup('cases.additionalFilters'),
  });

  const safeCases = cases ?? [];
  const safeMyCases = myCases ?? [];

  const casesListStatus =
    casesStatus !== APIStatus.success ? casesStatus : myCasesStatus;

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('cases.medicalCases')}
        subtitle={content('cases.sharedCases', safeCases.length)}
        rightAction={{
          icon: 'add-circle-outline',
          onPress: () => router.push('/new-case'),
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
            placeholder={content('cases.searchPlaceholder')}
          />
        </View>

        <ApiStatusView
          status={casesStatus}
          loadingMessage={content('cases.loadingCases')}
        >
          <UrgentCases onPress={() => setActiveTab('open')} cases={safeCases} />
        </ApiStatusView>

        {/* Status Tabs */}
        <TabBar
          tabs={tabs.map(([key, label]) => {
            let count: number;
            if (key === 'all') {
              count = safeCases.length;
            } else if (key === 'myCases') {
              count = safeMyCases.length;
            } else {
              count = safeCases.filter((c) => c.status === key).length;
            }
            return { key, label, count };
          })}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Quick Filters */}
        <QuickFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Cases List */}
        <ApiStatusView
          status={casesListStatus}
          loadingMessage={content('cases.loadingCases')}
        >
          <CasesList
            activeTab={activeTab}
            searchQuery={searchQuery}
            activeFilter={activeFilter}
            onSelect={handleCasePress}
            cases={activeTab === 'myCases' ? safeMyCases : safeCases}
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
        onPress={() => router.push('/new-case')}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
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

export default CasesScreen;
