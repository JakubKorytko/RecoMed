import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import LoadingSpinner from '@components/LoadingSpinner';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { CategoryResultsProps } from './types';

function CategoryResults({
  category,
  searching,
  results,
  onBack,
  onDrugSelect,
}: CategoryResultsProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const categoryLabels = contentGroup('drugLookup.categories');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Interactive
          onPress={onBack}
          hoverStyle={{ borderColor: colors.primary[500] }}
          style={[
            styles.backButton,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
        </Interactive>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {categoryLabels[category as keyof typeof categoryLabels]}
        </Text>
      </View>

      {searching && (
        <View style={{ paddingVertical: 20 }}>
          <LoadingSpinner
            size="sm"
            message={content('drugLookup.loadingMedications')}
          />
        </View>
      )}
      {!searching && results.length > 0 && (
        <Card style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
          {results.map((drug, index) => (
            <ListItem
              key={drug.id}
              icon="medical"
              iconColor={colors.primary[500]}
              iconBackground={withAlpha(colors.primary[500], 'medium')}
              title={drug.name}
              subtitle={
                drug.genericName?.toLowerCase() === drug.name.toLowerCase()
                  ? undefined
                  : drug.genericName
              }
              onPress={() => void onDrugSelect(drug)}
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
