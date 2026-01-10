import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import LoadingSpinner from '@components/LoadingSpinner';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { DrugInfo } from '@src/types/drug';

type CategoryResultsProps = {
  category: string;
  searching: boolean;
  results: DrugInfo[];
  onBack: () => void;
  onDrugSelect: (drug: DrugInfo) => void;
};

function CategoryResults({
  category,
  searching,
  results,
  onBack,
  onDrugSelect,
}: CategoryResultsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onBack}
          style={[
            styles.backButton,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {category}
        </Text>
      </View>

      {searching && (
        <View style={{ paddingVertical: 20 }}>
          <LoadingSpinner message={content('drugLookup.loadingMedications')} />
        </View>
      )}
      {!searching && results.length > 0 && (
        <Card style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
          {results.map((drug, index) => (
            <ListItem
              key={drug.id}
              icon="medical"
              iconColor={colors.primary[500]}
              iconBackground={colors.primary[500] + '20'}
              title={drug.name}
              subtitle={drug.genericName}
              onPress={() => onDrugSelect(drug)}
              showBorder={index < results.length - 1}
            />
          ))}
        </Card>
      )}
      {!searching && results.length === 0 && (
        <View style={styles.empty}>
          <Ionicons
            name="medical-outline"
            size={48}
            color={colors.neutral[500]}
          />
          <Text style={[styles.emptyText, { color: colors.text.tertiary }]}>
            {content('drugLookup.categoryResults.empty')}
          </Text>
        </View>
      )}
    </View>
  );
}

export default CategoryResults;
