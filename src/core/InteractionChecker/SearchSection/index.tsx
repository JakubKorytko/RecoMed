import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Card from '@components/Card';
import EmptyState from '@components/EmptyState';
import ListItem from '@components/ListItem';
import LoadingSpinner from '@components/LoadingSpinner';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { DrugInfo } from '@src/types/drug';

const CATEGORY_KEYS = [
  { key: 'cardiovascular', icon: 'heart-outline', colorKey: 'cardiology' },
  { key: 'antibiotics', icon: 'medical-outline', colorKey: 'success' },
  { key: 'painRelief', icon: 'bandage-outline', colorKey: 'warning' },
  { key: 'diabetes', icon: 'water-outline', colorKey: 'info' },
  { key: 'mentalHealth', icon: 'sad-outline', colorKey: 'neurology' },
  { key: 'respiratory', icon: 'cloud-outline', colorKey: 'internal' },
] as const;

type SearchSectionProps = {
  searchQuery: string;
  onSearch: (query: string) => void;
  searching: boolean;
  searchResults: DrugInfo[];
  selectedCategory: string | null;
  onCategorySelect: (category: string) => void;
  onClearCategory: () => void;
  onAddDrug: (drug: DrugInfo) => void;
  selectedDrugIds: string[];
  availableDrugs: DrugInfo[];
};

function SearchSection({
  searchQuery,
  onSearch,
  searching,
  searchResults,
  selectedCategory,
  onCategorySelect,
  onClearCategory,
  onAddDrug,
  selectedDrugIds,
  availableDrugs,
}: SearchSectionProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const categoryLabels = contentGroup('interactionChecker.categories');
  const searchResultsContent = contentGroup('interactionChecker.searchResults');

  const categories = CATEGORY_KEYS.map((cat) => ({
    ...cat,
    label: categoryLabels[cat.key],
    color: ['success', 'warning', 'info'].includes(cat.colorKey)
      ? colors[cat.colorKey as 'success' | 'warning' | 'info']
      : colors.specializations[
          cat.colorKey as keyof typeof colors.specializations
        ],
  }));

  return (
    <View style={styles.section}>
      <SectionTitle title={content('interactionChecker.addMedications')} />
      <SearchBar
        value={searchQuery}
        onChangeText={(text) => {
          void onSearch(text);
        }}
        placeholder={content('interactionChecker.searchPlaceholder')}
      />

      {selectedCategory && (
        <View
          style={[
            styles.categoryFilterBadge,
            { backgroundColor: colors.primary[500] + '15' },
          ]}
        >
          <Text
            style={[styles.categoryFilterText, { color: colors.primary[500] }]}
          >
            {content('interactionChecker.category')}:{' '}
            {categoryLabels[selectedCategory as keyof typeof categoryLabels] ||
              selectedCategory}
          </Text>
          <TouchableOpacity onPress={onClearCategory}>
            <Ionicons name="close" size={16} color={colors.primary[500]} />
          </TouchableOpacity>
        </View>
      )}

      {searching && (
        <View style={styles.searchLoading}>
          <LoadingSpinner message={content('interactionChecker.searching')} />
        </View>
      )}

      {!searching &&
        (searchQuery.length > 0 || selectedCategory) &&
        searchResults.length === 0 && (
          <EmptyState
            icon="search-outline"
            title={searchResultsContent.noResults}
            description={searchResultsContent.noResultsDescription}
          />
        )}

      {searchResults.length > 0 && (
        <Card style={styles.resultsCard}>
          {searchResults.slice(0, 8).map((drug, index) => (
            <ListItem
              key={drug.id}
              icon="medical"
              iconColor={colors.primary[500]}
              iconBackground={colors.primary[500] + '20'}
              title={drug.name}
              subtitle={drug.genericName}
              onPress={() => onAddDrug(drug)}
              showChevron={false}
              showBorder={index < Math.min(searchResults.length, 8) - 1}
              rightElement={
                <Ionicons
                  name="add-circle"
                  size={24}
                  color={colors.primary[500]}
                />
              }
            />
          ))}
        </Card>
      )}

      {searchQuery.length === 0 &&
        !selectedCategory &&
        searchResults.length === 0 && (
          <View style={styles.browseSection}>
            <Text
              style={[
                styles.browseSectionTitle,
                { color: colors.text.secondary },
              ]}
            >
              {content('interactionChecker.orBrowseByCategory')}
            </Text>
            <View style={styles.categoriesGrid}>
              {categories.map((category, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.categoryCard,
                    { backgroundColor: colors.background.secondary },
                  ]}
                  onPress={() => {
                    void onCategorySelect(category.label);
                  }}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: category.color + '20' },
                    ]}
                  >
                    <Ionicons
                      name={category.icon}
                      size={20}
                      color={category.color}
                    />
                  </View>
                  <Text
                    style={[
                      styles.categoryLabel,
                      { color: colors.text.secondary },
                    ]}
                    numberOfLines={1}
                  >
                    {category.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text
              style={[
                styles.browseSectionTitle,
                {
                  color: colors.text.secondary,
                  marginTop: Sizes.spacing.lg,
                },
              ]}
            >
              {content('interactionChecker.allMedications')}
            </Text>
            <Card style={styles.resultsCard}>
              {availableDrugs
                .filter((drug) => !selectedDrugIds.includes(drug.id))
                .slice(0, 6)
                .map((drug, index) => (
                  <ListItem
                    key={drug.id}
                    icon="medical"
                    iconColor={colors.primary[500]}
                    iconBackground={colors.primary[500] + '20'}
                    title={drug.name}
                    subtitle={drug.genericName}
                    onPress={() => onAddDrug(drug)}
                    showChevron={false}
                    showBorder={index < Math.min(availableDrugs.length, 6) - 1}
                    rightElement={
                      <Ionicons
                        name="add-circle"
                        size={24}
                        color={colors.primary[500]}
                      />
                    }
                  />
                ))}
            </Card>
          </View>
        )}
    </View>
  );
}

export default SearchSection;
