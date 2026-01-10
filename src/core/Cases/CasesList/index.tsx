import { useRouter } from 'expo-router';
import { View } from 'react-native';
import React from 'react';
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
}: CasesListProps) {
  const router = useRouter();
  const { content } = useContent();

  const filteredCases = getFilteredCases({
    cases,
    activeTab,
    searchQuery,
    activeFilter,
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
          actionLabel={content('cases.shareNewCase')}
          onAction={() => router.push('/new-case')}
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
