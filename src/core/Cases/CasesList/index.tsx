import { View } from 'react-native';
import React from 'react';
import { useAppRouter } from '@navigation';
import EmptyState from '@components/EmptyState';
import CaseCard from '@components/CaseCard';
import { useContent } from '@src/context/ContentContext';
import AnimatedListItem from '@components/AnimatedListItem';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import styles from './styles';
import { getFilteredCases } from './helpers';
import getEmptyState from './getEmptyState';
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
  const cascade = useCascadeOnce('cases-list');
  const { content } = useContent();

  const filteredCases = getFilteredCases({
    cases,
    activeTab,
    searchQuery,
    activeFilter,
    currentUserId,
  });

  const emptyState = getEmptyState({
    content,
    searchQuery,
    activeTab,
    activeTabLabel,
    onCreateCase: canCreateCase ? () => router.push('/case/new') : undefined,
    onClearSearch,
    onShowAll,
  });

  return (
    <View style={styles.casesSection}>
      {filteredCases.length === 0 ? (
        <EmptyState {...emptyState} />
      ) : (
        filteredCases.map((caseData, index) => (
          <AnimatedListItem key={caseData.id} index={index} cascade={cascade}>
            <CaseCard caseData={caseData} onPress={() => onSelect(caseData)} />
          </AnimatedListItem>
        ))
      )}
    </View>
  );
}

export default CasesList;
