import { useLocalSearchParams, usePathname, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import canCreateMedicalCase from '@src/utils/userCapabilities';
import CasesCompact from '#app/Cases/Compact';
import CasesWide from '#app/Cases/Wide';
import type { APITypes } from '@api';
import type { SortFilter } from '@src/types/filters';
import type { CasesScreenData } from '#app/Cases/types';

function getUrgentParamValue(urgentParam: string | string[] | undefined) {
  return Array.isArray(urgentParam) ? urgentParam[0] : urgentParam;
}

function CasesScreen() {
  const pathname = usePathname();
  const router = useRouter();
  const { isWide } = useResponsiveLayout();
  const { urgent: urgentParam } = useLocalSearchParams<{
    urgent?: string | string[];
  }>();
  const { currentUser } = useDataBank();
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
    const urgentValue = getUrgentParamValue(urgentParam);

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

  const onUrgentCasesPress = useCallback(() => {
    setActiveTab('all');
    setActiveFilter('urgent');
    router.replace({
      pathname: '/(tabs)/cases',
      params: { urgent: '1' },
    });
  }, [router]);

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

  const headerTitle = content('cases.medicalCases');
  const headerSubtitle = content('cases.sharedCases', cases.length);
  const searchPlaceholder = content('cases.searchPlaceholder');
  const currentUserId = currentUser?.id;

  const layoutProps: CasesScreenData = {
    headerTitle,
    headerSubtitle,
    searchPlaceholder,
    activeTab,
    setActiveTab,
    tabs: tabBarTabs,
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
    onCasePress: handleCasePress,
    onUrgentCasesPress,
    userCanCreateCase,
    currentUserId,
    onCreateCase: () => router.push('/case/new'),
  };

  return isWide ? (
    <CasesWide {...layoutProps} />
  ) : (
    <CasesCompact {...layoutProps} />
  );
}

export default CasesScreen;
