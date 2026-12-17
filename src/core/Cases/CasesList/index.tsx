import { View } from 'react-native';
import React from 'react';
import { useAppRouter } from '@navigation';
import EmptyState from '@components/EmptyState';
import CaseCard from '@components/CaseCard';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import { getFilteredCases } from './helpers';
import type { EmptyStateProps } from '@components/EmptyState/types';
import type { CasesListProps } from './types';

function CasesList({
  onSelect,
  cases,
  searchQuery,
  activeFilter,
  activeTab,
  canCreateCase = true,
  currentUserId,
  activeTabLabel,
  onClearSearch,
  onShowAll,
}: CasesListProps) {
  const router = useAppRouter();
  const { content } = useContent();

  const filteredCases = getFilteredCases({
    cases,
    activeTab,
    searchQuery,
    activeFilter,
    currentUserId,
  });

  const isStatusTab =
    activeTab !== 'all' &&
    activeTab !== 'myCases' &&
    activeTab !== 'doctorQueue';
  let emptyState: EmptyStateProps = {
    icon: 'folder-open-outline',
    title: content('cases.noCasesFound'),
    description: content('cases.shareCaseToGetInsights'),
    actionLabel: canCreateCase ? content('cases.shareNewCase') : undefined,
    onAction: canCreateCase ? () => router.push('/case/new') : undefined,
  };
  if (searchQuery) {
    emptyState = {
      icon: 'search-outline',
      title: content('cases.noMatchesFor', searchQuery),
      description: content('cases.tryAdjustingSearch'),
      actionLabel: onClearSearch ? content('cases.clearSearch') : undefined,
      onAction: onClearSearch,
    };
  } else if (isStatusTab && activeTabLabel) {
    emptyState = {
      icon: 'folder-open-outline',
      title: content('cases.noCasesInStatus', activeTabLabel),
      description: content('cases.noCasesInStatusHint'),
      actionLabel: onShowAll ? content('cases.showAllCases') : undefined,
      onAction: onShowAll,
    };
  }

  return (
    <View style={styles.casesSection}>
      {filteredCases.length === 0 ? (
        <EmptyState {...emptyState} />
      ) : (
        filteredCases.map((caseData) => (
          <CaseCard
            key={caseData.id}
            caseData={caseData}
            onPress={() => onSelect(caseData)}
          />
        ))
      )}
    </View>
  );
}

export default CasesList;
