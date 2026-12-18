import React from 'react';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import { useTheme } from '@src/context/ThemeContext';
import { filterDrugs } from '#app/DrugLookup/DrugList/helpers';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { DrugListProps } from './types';

function DrugList({ drugs, showLimit, onDrugSelect }: DrugListProps) {
  const { colors } = useTheme();
  const displayDrugs = showLimit ? drugs.slice(0, showLimit) : drugs;
  const uniqueDrugs = filterDrugs(displayDrugs);

  return (
    <Card style={styles.card}>
      {uniqueDrugs.map((drug, index) => (
        <ListItem
          key={`${drug.externalId || drug.id}-${drug.name}-${index}`}
          icon="medical"
          iconColor={colors.primary[500]}
          iconBackground={withAlpha(colors.primary[500], 'medium')}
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
