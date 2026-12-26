import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { useAppRouter } from '@navigation';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import {
  APIStatus,
  callAPI,
  useAPI,
  useRevalidateOnFocus,
  usePagedList,
} from '@api';
import useDebounced from '@src/hooks/useDebounced';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import canCreateMedicalCase from '@src/utils/userCapabilities';
import CasesCompact from '#app/Cases/Compact';
import CasesWide from '#app/Cases/Wide';
import useOnChange from '@src/hooks/useOnChange';
import useCountUp from '@src/hooks/useCountUp';
import type { APITypes } from '@api';
import type { SetStateAction } from 'react';
import type { SortFilter } from '@src/types/filters';
import type { CasesScreenData } from '#app/Cases/types';

function getParamValue(param: string | string[] | undefined) {
  return Array.isArray(param) ? param[0] : param;
}

// These tabs filter by the viewer's role on a case, not by its status
const SCOPE_TABS = ['mine', 'toReview'];

const CASES_TAB_ROUTES = ['/cases', '/(tabs)/cases'] as const;

function CasesScreen() {
  const router = useAppRouter();
  const { isWide } = useResponsiveLayout();
  const { urgent: urgentParam, search: searchTagParam } = useLocalSearchParams<{
    urgent?: string | string[];
    search?: string | string[];
  }>();
  const { currentUser } = useDataBank();
  const { content, contentGroup } = useContent();
  const userCanCreateCase = canCreateMedicalCase(currentUser?.role);
  const [activeTab, setActiveTab] = useState('all');
  const {
    value: urgentCases,
    status: urgentCasesStatus,
    refresh: refetchUrgentCases,
    revalidate: revalidateUrgentCases,
  } = useAPI('cases$getUrgentCases', {
    placeholder: [],
  });
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SortFilter>('latest');

  const query = useDebounced(searchQuery.trim());
  const scope = SCOPE_TABS.includes(activeTab) ? activeTab : '';
  const status = activeTab === 'all' || scope ? '' : activeTab;
  const {
    items: cases,
    status: casesStatus,
    loadMore,
    refresh: refetchCases,
    revalidate: revalidateCases,
  } = usePagedList<APITypes.Cases.MedicalCaseListItem>(
    'cases$getCasesPage',
    [query, status, scope, activeFilter].join('|'),
    (page) =>
      callAPI('cases$getCasesPage', {
        page,
        search: query,
        status,
        scope,
        sort: activeFilter,
      }),
  );
  const {
    value: summary,
    status: summaryStatus,
    revalidate: revalidateSummary,
  } = useAPI('cases$getCaseSummary');

  const searchParam = getParamValue(searchTagParam);
  useOnChange([searchParam], () => {
    if (searchParam) {
      setSearchQuery(searchParam);
      setActiveTab('all');
    }
  });

  const changeSearch = (next: SetStateAction<string>) => {
    setSearchQuery(next);
    // Editing the box drops the route param, so the same tag can be opened again.
    if (next !== searchParam && searchParam) router.setParams({ search: '' });
  };

  const urgentValue = getParamValue(urgentParam);
  useOnChange([urgentValue], () => {
    if (urgentValue === '1' || urgentValue === 'true') {
      setActiveFilter('urgent');
    }
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchCases();
    await revalidateSummary();
    await refetchUrgentCases();
    setRefreshing(false);
  };

  useRevalidateOnFocus(
    CASES_TAB_ROUTES,
    revalidateCases,
    revalidateSummary,
    revalidateUrgentCases,
  );

  const handleCasePress = (caseData: APITypes.Cases.MedicalCaseListItem) => {
    router.push(`/case/${caseData.id}`);
  };

  const onUrgentCasesPress = () => {
    setActiveTab('all');
    setActiveFilter('urgent');
    router.replace({
      pathname: '/(tabs)/cases',
      params: { urgent: '1' },
    });
  };

  const tabs = Object.entries({
    ...contentGroup('cases.status'),
    ...contentGroup('cases.additionalFilters'),
  });

  const casesLoaded = summaryStatus === APIStatus.success && summary !== null;
  const sharedCount = useCountUp(summary?.total ?? 0, 'cases-shared');

  const tabBarTabs = tabs.map(([key, label]) => {
    let count = summary?.byStatus[key as APITypes.Cases.CaseStatus] ?? 0;
    if (key === 'all') count = summary?.total ?? 0;
    if (key === 'mine') count = summary?.mine ?? 0;
    if (key === 'toReview') count = summary?.toReview ?? 0;
    return { key, label, count: casesLoaded ? count : '-' };
  });

  const onFilterChange = (nextFilter: SortFilter) => {
    setActiveFilter(nextFilter);
    if (nextFilter !== 'urgent' && urgentValue) {
      router.replace('/(tabs)/cases');
    }
  };

  const layoutProps: CasesScreenData = {
    header: {
      title: content('cases.medicalCases'),
      subtitle: casesLoaded
        ? content('cases.sharedCases', sharedCount)
        : undefined,
    },
    search: {
      placeholder: content('cases.searchPlaceholder'),
      query: searchQuery,
      onChange: changeSearch,
    },
    tabs: { items: tabBarTabs, active: activeTab, onChange: setActiveTab },
    filter: { active: activeFilter, onChange: onFilterChange },
    list: {
      status: casesStatus,
      cases,
      popularTags: summary?.popularTags ?? [],
      onTagPress: (tag: string) => changeSearch(`#${tag}`),
      onEndReached: () => {
        void loadMore();
      },
      onCasePress: handleCasePress,
      canCreateCase: userCanCreateCase,
      onRetry: () => {
        void onRefresh();
      },
      activeTabLabel: tabs.find(([key]) => key === activeTab)?.[1],
      onClearSearch: () => changeSearch(''),
      onShowAll: () => setActiveTab('all'),
    },
    urgent: {
      status: urgentCasesStatus,
      cases: urgentCases,
      onPress: onUrgentCasesPress,
    },
    refresh: { refreshing, onRefresh },
    onCreateCase: () => router.push('/case/new'),
  };

  return isWide ? (
    <CasesWide {...layoutProps} />
  ) : (
    <CasesCompact {...layoutProps} />
  );
}

export default CasesScreen;
