import React from 'react';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { DrugListProps } from './types';

function DrugList({ drugs, showLimit, onDrugSelect }: DrugListProps) {
  const { colors } = useTheme();
  const displayDrugs = showLimit ? drugs.slice(0, showLimit) : drugs;
  const uniqueDrugs = displayDrugs.filter((drug, index, list) => {
    const key = [
      drug.externalId?.trim() || '',
      String(drug.id),
      drug.name?.trim() || '',
    ]
      .filter(Boolean)
      .join(':');

    return (
      index ===
      list.findIndex((candidate) => {
        const candidateKey = [
          candidate.externalId?.trim() || '',
          String(candidate.id),
          candidate.name?.trim() || '',
        ]
          .filter(Boolean)
          .join(':');
        return candidateKey === key;
      })
    );
  });

  return (
    <Card style={styles.card}>
      {uniqueDrugs.map((drug, index) => (
        <ListItem
          key={`${drug.externalId || drug.id}-${drug.name}-${index}`}
          icon="medical"
          iconColor={colors.primary[500]}
          iconBackground={colors.primary[500] + '20'}
          title={drug.name}
          subtitle={
            drug.genericName && drug.genericName !== drug.name
              ? drug.genericName
              : undefined
          }
          onPress={() => void onDrugSelect(drug)}
          showBorder={index < uniqueDrugs.length - 1}
        />
      ))}
    </Card>
  );
}

export default DrugList;
