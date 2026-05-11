import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, usePathname, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import CasesList from '#app/Cases/CasesList';
import UrgentCases from '#app/Cases/UrgentCases';
import QuickFilters from '#app/Cases/QuickFilters';
import { APIStatus, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import canCreateMedicalCase from '@src/utils/userCapabilities';
import type { APITypes } from '@api';
import type { SortFilter } from '@src/types/filters';

function CasesScreen() {
  const pathname = usePathname();
  const router = useRouter();
  const { isWide } = useResponsiveLayout();
  const { urgent: urgentParam } = useLocalSearchParams<{ urgent?: string }>();
  const { currentUser } = useDataBank();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const userCanCreateCase = canCreateMedicalCase(currentUser?.role);
  const [activeTab, setActiveTab] = useState('all');
  const {
    value: cases,
    status: casesStatus,
    refresh: refetchCases,
  } = useAPI('cases$getAllCases', {
    placeholder: [],
  });
  const {
    value: myCases,
    status: myCasesStatus,
    refresh: refetchMyCases,
  } = useAPI('cases$getMyCases', {
    placeholder: [],
  });
  const {
    value: doctorQueueCases,
    status: doctorQueueStatus,
    refresh: refetchDoctorQueue,
  } = useAPI('cases$getDoctorQueue', {
    placeholder: [],
  });
  const {
    value: urgentCases,
    status: urgentCasesStatus,
    refresh: refetchUrgentCases,
  } = useAPI('cases$getUrgentCases', {
    placeholder: [],
  });
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SortFilter>('latest');

  useEffect(() => {
    let urgentValue: string | undefined;
    const urgentParamValue: unknown = urgentParam;

    if (typeof urgentParamValue === 'string') {
      urgentValue = urgentParamValue;
    } else if (Array.isArray(urgentParamValue)) {
      const [firstParam] = urgentParamValue as unknown[];
      if (typeof firstParam === 'string') {
        urgentValue = firstParam;
      }
    }

    if (urgentValue === '1' || urgentValue === 'true') {
      setActiveFilter('urgent');
    }
  }, [urgentParam]);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchCases();
    await refetchMyCases();
    await refetchDoctorQueue();
    await refetchUrgentCases();
    setRefreshing(false);
  };

  useEffect(() => {
    const onCasesRoute = pathname === '/cases' || pathname === '/(tabs)/cases';
    if (!onCasesRoute) {
      return;
    }
    void refetchCases();
    void refetchMyCases();
    void refetchDoctorQueue();
    void refetchUrgentCases();
  }, [
    pathname,
    refetchCases,
    refetchMyCases,
    refetchDoctorQueue,
    refetchUrgentCases,
  ]);

  const handleCasePress = (caseData: APITypes.Cases.MedicalCase) => {
    router.push(`/case/${caseData.id}`);
  };

  const tabs = Object.entries({
    ...contentGroup('cases.status'),
    ...contentGroup('cases.additionalFilters'),
  });

  let casesListStatus = casesStatus;
  if (activeTab === 'myCases') {
    casesListStatus = myCasesStatus;
  } else if (activeTab === 'doctorQueue') {
    casesListStatus = doctorQueueStatus;
  }

  let visibleCases = cases;
  if (activeTab === 'myCases') {
    visibleCases = myCases;
  } else if (activeTab === 'doctorQueue') {
    visibleCases = doctorQueueCases;
  }

  const headerRightAction = userCanCreateCase
    ? {
        icon: 'add-circle-outline' as const,
        onPress: () => router.push('/case/new'),
      }
    : undefined;

  const urgentCasesOnPress = useCallback(() => {
    setActiveTab('all');
    setActiveFilter('urgent');
    router.replace({
      pathname: '/(tabs)/cases',
      params: { urgent: '1' },
    });
  }, [router]);

  const tabBarTabs = useMemo(
    () =>
      tabs.map(([key, label]) => {
        let count: number;
        if (key === 'all') {
          count = cases.length;
        } else if (key === 'myCases') {
          count = myCases.length;
        } else {
          count = cases.filter((c) => c.status === key).length;
        }
        return { key, label, count };
      }),
    [cases, myCases, tabs],
  );

  const onFilterChange = useCallback(
    (nextFilter: SortFilter) => {
      setActiveFilter(nextFilter);
      if (nextFilter !== 'urgent') {
        router.replace('/(tabs)/cases');
      }
    },
    [router],
  );

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('cases.medicalCases')}
        subtitle={content('cases.sharedCases', cases.length)}
        rightAction={headerRightAction}
      />

      {isWide ? (
        <View style={styles.wideShell}>
          <View style={styles.wideSidebar}>
            <View style={styles.searchContainerWide}>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder={content('cases.searchPlaceholder')}
              />
            </View>

            {urgentCasesStatus !== APIStatus.loading ? (
              <UrgentCases onPress={urgentCasesOnPress} cases={urgentCases} />
            ) : null}

            <TabBar
              tabs={tabBarTabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              wrapOnWide={isWide}
            />

            <QuickFilters
              activeFilter={activeFilter}
              onFilterChange={onFilterChange}
            />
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
              status={casesListStatus}
              placeholderItemStyle={{ minHeight: 190, borderRadius: 18 }}
              placeholderContainerStyle={{
                paddingHorizontal: Sizes.spacing.lg,
              }}
              placeholderCount={3}
              viewStyle={{ width: '100%', flex: 1 }}
            >
              <CasesList
                activeTab={activeTab}
                searchQuery={searchQuery}
                activeFilter={activeFilter}
                onSelect={handleCasePress}
                cases={visibleCases}
                canCreateCase={userCanCreateCase}
                currentUserId={currentUser?.id}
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
              placeholder={content('cases.searchPlaceholder')}
            />
          </View>

          {urgentCasesStatus !== APIStatus.loading ? (
            <UrgentCases onPress={urgentCasesOnPress} cases={urgentCases} />
          ) : null}

          {/* Status Tabs */}
          <TabBar
            tabs={tabBarTabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            wrapOnWide={isWide}
          />

          {/* Quick Filters */}
          <QuickFilters
            activeFilter={activeFilter}
            onFilterChange={onFilterChange}
          />

          {/* Cases List */}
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
              onSelect={handleCasePress}
              cases={visibleCases}
              canCreateCase={userCanCreateCase}
              currentUserId={currentUser?.id}
            />
          </ApiStatusView>
        </ScrollView>
      )}

      {/* Floating Action Button */}
      {userCanCreateCase ? (
        <TouchableOpacity
          style={[
            styles.fab,
            {
              backgroundColor: colors.primary[500],
              shadowColor: colors.primary[500],
            },
          ]}
          onPress={() => router.push('/case/new')}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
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
  wideScrollView: {
    flex: 1,
    minHeight: 0,
  },
  wideScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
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
