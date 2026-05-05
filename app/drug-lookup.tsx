import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';
import Header from '@components/Header';
import LoadingSpinner from '@components/LoadingSpinner';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import EmptyState from '@components/EmptyState';
import RecentSearches from '#app/DrugLookup/RecentSearches';
import CategoriesGrid from '#app/DrugLookup/CategoriesGrid';
import CategoryResults from '#app/DrugLookup/CategoryResults';
import InteractionCheckerCard from '#app/DrugLookup/InteractionCheckerCard';
import DrugList from '#app/DrugLookup/DrugList';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import { shouldShowDrugCategories } from '@src/utils/featureFlags';
import { APIStatus, callAPI } from '@api';
import useSearchHandler from '#app/Drugs/useSearchHandler';
import type { APITypes } from '@api';

function DrugLookupScreen() {
  const router = useRouter();
  const { colors } = useTheme();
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
    } finally {
      setSearchModel((model) => ({ ...model, searching: false }));
    }
  };

  const handleBackFromCategory = () => {
    setSearchModel((model) => ({ ...model, results: [], category: null }));
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('drugLookup.title')}
        showBack
        onBack={() => router.back()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Search */}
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

        {/* Loading */}
        {searchModel.searching && (
          <View style={styles.loadingContainer}>
            <LoadingSpinner message={content('drugLookup.searching')} />
          </View>
        )}

        {!searchModel.searching &&
          searchModel.query.length > 0 &&
          searchModel.results.length === 0 &&
          !searchModel.category && (
            <EmptyState
              icon="search-outline"
              title={searchResultsContent.noResults}
              description={searchResultsContent.noResultsDescription}
            />
          )}

        {searchModel.results.length > 0 && !searchModel.category && (
          <DrugList
            drugs={searchModel.results}
            onDrugSelect={handleDrugSelect}
          />
        )}

        {searchModel.query.length === 0 && !searchModel.category && (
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
            <InteractionCheckerCard />
          </>
        )}

        {showDrugCategories && searchModel.category && (
          <CategoryResults
            category={searchModel.category}
            searching={searchModel.searching}
            results={searchModel.results}
            onBack={handleBackFromCategory}
            onDrugSelect={handleDrugSelect}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    marginBottom: Sizes.spacing.lg,
  },
  loadingContainer: {
    paddingVertical: Sizes.spacing.xl,
  },
  section: {
    marginBottom: Sizes.spacing.xl,
  },
});

export default DrugLookupScreen;
