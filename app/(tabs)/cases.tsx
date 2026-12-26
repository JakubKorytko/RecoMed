import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { useAppRouter } from '@navigation';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { APIStatus, useAPI, useRevalidateOnFocus } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import canCreateMedicalCase from '@src/utils/userCapabilities';
import CasesCompact from '#app/Cases/Compact';
import CasesWide from '#app/Cases/Wide';
import useOnChange from '@src/hooks/useOnChange';
import useCountUp from '@src/hooks/useCountUp';
import type { APITypes } from '@api';
import type { SortFilter } from '@src/types/filters';
import type { CasesScreenData } from '#app/Cases/types';

function getUrgentParamValue(urgentParam: string | string[] | undefined) {
  return Array.isArray(urgentParam) ? urgentParam[0] : urgentParam;
}

const CASES_TAB_ROUTES = ['/cases', '/(tabs)/cases'] as const;

function CasesScreen() {
  const router = useAppRouter();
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
    revalidate: revalidateCases,
  } = useAPI('cases$getAllCases', {
    placeholder: [],
  });
  const {
    value: myCases,
    status: myCasesStatus,
    refresh: refetchMyCases,
    revalidate: revalidateMyCases,
  } = useAPI('cases$getMyCases', {
    placeholder: [],
  });
  const {
    value: doctorQueueCases,
    status: doctorQueueStatus,
    refresh: refetchDoctorQueue,
    revalidate: revalidateDoctorQueue,
  } = useAPI('cases$getDoctorQueue', {
    placeholder: [],
  });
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

  const urgentValue = getUrgentParamValue(urgentParam);
  useOnChange([urgentValue], () => {
    if (urgentValue === '1' || urgentValue === 'true') {
      setActiveFilter('urgent');
    }
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchCases();
    await refetchMyCases();
    await refetchDoctorQueue();
    await refetchUrgentCases();
    setRefreshing(false);
  };

  useRevalidateOnFocus(
    CASES_TAB_ROUTES,
    revalidateCases,
    revalidateMyCases,
    revalidateDoctorQueue,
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

  // New cases go straight to review, so a draft tab would have nothing to list.
  const tabs = Object.entries({
    ...contentGroup('cases.status'),
    ...contentGroup('cases.additionalFilters'),
  }).filter(([key]) => key !== 'draft');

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

  const casesLoaded = casesStatus === APIStatus.success;
  const sharedCount = useCountUp(cases.length, 'cases-shared');

  const tabBarTabs = tabs.map(([key, label]) => {
    let count: number;
    if (key === 'all') {
      count = cases.length;
    } else if (key === 'myCases') {
      count = myCases.length;
    } else if (key === 'doctorQueue') {
      count = doctorQueueCases.length;
    } else {
      count = cases.filter((c) => c.status === key).length;
    }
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
      onChange: setSearchQuery,
    },
    tabs: { items: tabBarTabs, active: activeTab, onChange: setActiveTab },
    filter: { active: activeFilter, onChange: onFilterChange },
    list: {
      status: casesListStatus,
      cases: visibleCases,
      onCasePress: handleCasePress,
      canCreateCase: userCanCreateCase,
      currentUserId: currentUser?.id,
      onRetry: () => {
        void onRefresh();
      },
      activeTabLabel: tabs.find(([key]) => key === activeTab)?.[1],
      onClearSearch: () => setSearchQuery(''),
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
