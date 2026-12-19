import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useAppRouter } from '@navigation';
import EmptyState from '@components/EmptyState';
import LoadingSpinner from '@components/LoadingSpinner';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import RecentSearches from '#app/DrugLookup/RecentSearches';
import CategoriesGrid from '#app/DrugLookup/CategoriesGrid';
import CategoryResults from '#app/DrugLookup/CategoryResults';
import DrugList from '#app/DrugLookup/DrugList';
import InteractionCheckerCard from '#app/DrugLookup/InteractionCheckerCard';
import { APIStatus, callAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useSearchHandler from '#app/Drugs/useSearchHandler';
import { shouldShowDrugCategories } from '@src/utils/featureFlags';
import styles from './styles';
import type { APITypes } from '@api';
import type { DrugLookupPanelProps } from './types';

function DrugLookupPanel({
  embedded = false,
  onBack,
  onOpenInteractionChecker,
}: DrugLookupPanelProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { content, contentGroup } = useContent();
  const searchResultsContent = contentGroup('drugLookup.searchResults');
  const showDrugCategories = shouldShowDrugCategories();
  const [searchModel, setSearchModel] = useSearchHandler();
  const [recentSearchesRefreshKey, setRecentSearchesRefreshKey] = useState(0);

  const refreshRecentSearches = () => {
    setRecentSearchesRefreshKey((prev) => prev + 1);
  };

  const persistRecentSearch = async (query: string) => {
    const normalized = query.trim();
    if (!normalized) {
      return;
    }
    const response = await callAPI('user$saveRecentSearch', {
      body: { query: normalized },
    });
    if (response.status === APIStatus.success) {
      refreshRecentSearches();
    }
  };

  const removeRecentSearch = async (query: string) => {
    const normalized = query.trim();
    if (!normalized) {
      return;
    }
    const response = await callAPI('user$removeRecentSearch', {
      params: { query: normalized },
      body: undefined,
    });
    if (response.status === APIStatus.success) {
      refreshRecentSearches();
    }
  };

  const handleDrugSelect = async (drug: APITypes.Drugs.DrugInfo) => {
    setSearchModel((model) => ({
      ...model,
      query: '',
      results: [],
    }));
    await persistRecentSearch(drug.name);

    const externalId = drug.setId || drug.externalId?.trim();
    if (!externalId) {
      return;
    }
    const targetUrl = `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${encodeURIComponent(externalId)}`;

    try {
      await Linking.openURL(targetUrl);
    } catch (error) {
      console.error('Error opening DailyMed label:', error);
    }
  };

  const handleCategorySelect = async (
    category: APITypes.Drugs.DrugCategory,
  ) => {
    setSearchModel((model) => ({
      ...model,
      category,
      searching: true,
    }));
    try {
      const { value: results } = await callAPI('drugs$getDrugsByCategory', {
        category,
      });
      setSearchModel((model) => ({ ...model, results: results ?? [] }));
    } catch (error) {
      console.error('Error fetching category:', error);
    }
    setSearchModel((model) => ({ ...model, searching: false }));
  };

  const handleBackFromCategory = () => {
    setSearchModel((model) => ({ ...model, results: [], category: null }));
  };

  return (
    <View style={styles.container}>
      {embedded ? (
        <View
          style={[
            styles.embeddedHeader,
            { borderBottomColor: colors.border.default },
          ]}
        >
          <Text style={[styles.embeddedTitle, { color: colors.text.primary }]}>
            {content('drugLookup.title')}
          </Text>
          {onBack ? (
            <TouchableOpacity onPress={onBack} hitSlop={10}>
              <Ionicons name="close" size={24} color={colors.text.secondary} />
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator
        scrollBarTrackInset={{
          bottom: 28,
        }}
        contentContainerStyle={[
          styles.scrollContent,
          embedded ? styles.scrollContentEmbedded : null,
          isWide && !embedded ? styles.scrollContentWide : null,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchModel.query}
            onChangeText={(query) => {
              setSearchModel((model) => ({ ...model, query }));
            }}
            placeholder={content('drugLookup.searchPlaceholder')}
            autoFocus
          />
        </View>

        {searchModel.searching && (
          <View style={styles.loadingContainer}>
            <LoadingSpinner message={content('drugLookup.searching')} />
          </View>
        )}

        {!searchModel.searching &&
        searchModel.query.length > 0 &&
        searchModel.results.length === 0 &&
        !searchModel.category ? (
          <EmptyState
            icon="search-outline"
            title={searchResultsContent.noResults}
            description={searchResultsContent.noResultsDescription}
          />
        ) : null}

        {searchModel.results.length > 0 && !searchModel.category ? (
          <DrugList
            drugs={searchModel.results}
            onDrugSelect={handleDrugSelect}
          />
        ) : null}

        {searchModel.query.length === 0 && !searchModel.category ? (
          <>
            <View style={styles.section}>
              <SectionTitle title={content('drugLookup.recentSearches')} />
              <RecentSearches
                onSearch={(query) => {
                  setSearchModel((model) => ({ ...model, query }));
                }}
                onDeleteSearch={(query) => {
                  void removeRecentSearch(query);
                }}
                refreshTrigger={recentSearchesRefreshKey}
              />
            </View>
            {showDrugCategories ? (
              <View style={styles.section}>
                <SectionTitle title={content('drugLookup.browseByCategory')} />
                <CategoriesGrid
                  onCategorySelect={(category) => {
                    void handleCategorySelect(category);
                  }}
                />
              </View>
            ) : null}
            {!embedded ? (
              <View style={styles.interactionCardWrap}>
                <InteractionCheckerCard
                  horizontal={isWide}
                  onPress={
                    onOpenInteractionChecker
                      ? onOpenInteractionChecker
                      : () => router.push('/tools/interaction-checker')
                  }
                />
              </View>
            ) : null}
          </>
        ) : null}

        {showDrugCategories && searchModel.category ? (
          <CategoryResults
            category={searchModel.category}
            searching={searchModel.searching}
            results={searchModel.results}
            onBack={handleBackFromCategory}
            onDrugSelect={handleDrugSelect}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

export default DrugLookupPanel;
