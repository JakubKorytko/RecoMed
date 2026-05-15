import { View } from 'react-native';
import React from 'react';
import { useAppRouter } from '@navigation';
import EmptyState from '@components/EmptyState';
import CaseCard from '@components/CaseCard';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import { getFilteredCases } from './helpers';
import type { CasesListProps } from './types';

function CasesList({
  onSelect,
  cases,
  searchQuery,
  activeFilter,
  activeTab,
  canCreateCase = true,
  currentUserId,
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

  return (
    <View style={styles.casesSection}>
      {filteredCases.length === 0 ? (
        <EmptyState
          icon="folder-open-outline"
          title={content('cases.noCasesFound')}
          description={
            searchQuery
              ? content('cases.tryAdjustingSearch')
              : content('cases.shareCaseToGetInsights')
          }
          actionLabel={
            canCreateCase ? content('cases.shareNewCase') : undefined
          }
          onAction={canCreateCase ? () => router.push('/case/new') : undefined}
        />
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
