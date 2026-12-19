import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Interactive from '@components/Interactive';
import Card from '@components/Card';
import EmptyState from '@components/EmptyState';
import ListItem from '@components/ListItem';
import LoadingSpinner from '@components/LoadingSpinner';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { shouldShowDrugCategories } from '@src/utils/featureFlags';
import { CATEGORY_KEYS, filterDrugs } from '#app/DrugLookup/DrugList/helpers';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { SearchSectionProps } from './types';
import type { CategoryColorKey } from '#app/DrugLookup/types';

function SearchSection({ search, selectedDrugIds }: SearchSectionProps) {
  const {
    query: searchQuery,
    onSearch,
    searching,
    results: searchResults,
    category: selectedCategory,
    onCategorySelect,
    onClearCategory,
    onAddDrug,
  } = search;
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const showDrugCategories = shouldShowDrugCategories();
  const categoryLabels = contentGroup('interactionChecker.categories');
  const searchResultsContent = contentGroup('interactionChecker.searchResults');
  const visibleSearchResults = filterDrugs(
    searchResults.filter(
      (drug) => !selectedDrugIds.includes(drug.id.toString()),
    ),
  );

  const categories = CATEGORY_KEYS.map((cat) => ({
    ...cat,
    label: categoryLabels[cat.key],
    color: ['success', 'warning', 'info'].includes(cat.colorKey)
      ? colors[cat.colorKey as CategoryColorKey]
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
            { backgroundColor: withAlpha(colors.primary[500], 'soft') },
          ]}
        >
          <Text
            style={[styles.categoryFilterText, { color: colors.primary[500] }]}
          >
            {content('interactionChecker.category')}:{' '}
            {categoryLabels[selectedCategory] || selectedCategory}
          </Text>
          <TouchableOpacity onPress={onClearCategory}>
            <Ionicons name="close" size={16} color={colors.primary[500]} />
          </TouchableOpacity>
        </View>
      )}

      {searching && (
        <View style={styles.searchLoading}>
          <LoadingSpinner
            size="sm"
            message={content('interactionChecker.searching')}
          />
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

      {visibleSearchResults.length > 0 && (
        <Card style={styles.resultsCard}>
          {visibleSearchResults.slice(0, 8).map((drug, index) => (
            <ListItem
              key={`${drug.externalId || drug.id}-${drug.name}-${index}`}
              icon="medical"
              iconColor={colors.primary[500]}
              iconBackground={withAlpha(colors.primary[500], 'medium')}
              title={drug.name}
              subtitle={drug.genericName}
              onPress={() => onAddDrug(drug)}
              showChevron={false}
              showBorder={index < Math.min(visibleSearchResults.length, 8) - 1}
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

      {showDrugCategories &&
        searchQuery.length === 0 &&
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
                <Interactive
                  key={index}
                  style={[
                    styles.categoryCard,
                    {
                      backgroundColor: colors.background.secondary,
                      borderColor: colors.border.default,
                    },
                  ]}
                  hoverStyle={{ borderColor: category.color }}
                  onPress={() => {
                    void onCategorySelect(category.key);
                  }}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: withAlpha(category.color, 'medium') },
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
                </Interactive>
              ))}
            </View>
          </View>
        )}
    </View>
  );
}

export default SearchSection;
