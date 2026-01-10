import React from 'react';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { DrugInfo } from '@src/types/drug';

type DrugListProps = {
  drugs: DrugInfo[];
  showLimit?: number;
  onDrugSelect: (drug: DrugInfo) => void;
};

function DrugList({ drugs, showLimit, onDrugSelect }: DrugListProps) {
  const { colors } = useTheme();
  const displayDrugs = showLimit ? drugs.slice(0, showLimit) : drugs;

  return (
    <Card style={styles.card}>
      {displayDrugs.map((drug, index) => (
        <ListItem
          key={drug.id}
          icon="medical"
          iconColor={colors.primary[500]}
          iconBackground={colors.primary[500] + '20'}
          title={drug.name}
          subtitle={drug.genericName}
          onPress={() => onDrugSelect(drug)}
          showBorder={index < displayDrugs.length - 1}
        />
      ))}
    </Card>
  );
}

export default DrugList;
