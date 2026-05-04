import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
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
import type { APITypes } from '@api';

function DrugLookupScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const searchResultsContent = contentGroup('drugLookup.searchResults');
  const showDrugCategories = shouldShowDrugCategories();

  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<APITypes.Drugs.DrugInfo[]>(
    [],
  );
  const [selectedCategory, setSelectedCategory] =
    useState<APITypes.Drugs.DrugCategory | null>(null);
  const [recentSearchesRefreshKey, setRecentSearchesRefreshKey] = useState(0);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRequestIdRef = useRef(0);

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

  const handleSearch = async (
    query: string,
    options?: { persistRecent?: boolean },
  ) => {
    if (showDrugCategories) {
      setSelectedCategory(null);
    }

    const normalized = query.trim();
    if (normalized.length < 1) {
      setSearchResults([]);
      return;
    }

    const requestId = ++searchRequestIdRef.current;
    setSearching(true);
    try {
      const { value: results } = await callAPI('drugs$searchDrugs', {
        query: normalized,
      });
      if (requestId !== searchRequestIdRef.current) {
        return;
      }
      setSearchResults(results ?? []);
      if (options?.persistRecent) {
        await persistRecentSearch(normalized);
      }
    } catch (error) {
      console.error('Error searching drugs:', error);
    } finally {
      if (requestId === searchRequestIdRef.current) {
        setSearching(false);
      }
    }
  };

  useEffect(() => {
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = null;
    }

    const normalized = searchQuery.trim();
    if (!normalized) {
      searchRequestIdRef.current += 1;
      setSearching(false);
      setSearchResults([]);
      return;
    }

    searchDebounceRef.current = setTimeout(() => {
      void handleSearch(normalized);
    }, 300);

    return () => {
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
        searchDebounceRef.current = null;
      }
    };
  }, [searchQuery]);

  const handleDrugSelect = async (drug: APITypes.Drugs.DrugInfo) => {
    setSearchQuery('');
    setSearchResults([]);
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
    setSelectedCategory(category);
    setSearching(true);
    try {
      const { value: results } = await callAPI('drugs$getDrugsByCategory', {
        category,
      });
      setSearchResults(results ?? []);
    } catch (error) {
      console.error('Error fetching category:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleBackFromCategory = () => {
    setSelectedCategory(null);
    setSearchResults([]);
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
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
            }}
            onSubmit={() => {
              if (searchDebounceRef.current) {
                clearTimeout(searchDebounceRef.current);
                searchDebounceRef.current = null;
              }
              void handleSearch(searchQuery, { persistRecent: true });
            }}
            placeholder={content('drugLookup.searchPlaceholder')}
            autoFocus
          />
        </View>

        {/* Loading */}
        {searching && (
          <View style={styles.loadingContainer}>
            <LoadingSpinner message={content('drugLookup.searching')} />
          </View>
        )}

        {!searching &&
          searchQuery.length > 0 &&
          searchResults.length === 0 &&
          !selectedCategory && (
            <EmptyState
              icon="search-outline"
              title={searchResultsContent.noResults}
              description={searchResultsContent.noResultsDescription}
            />
          )}

        {searchResults.length > 0 && !selectedCategory && (
          <DrugList drugs={searchResults} onDrugSelect={handleDrugSelect} />
        )}

        {searchQuery.length === 0 && !selectedCategory && (
          <>
            <View style={styles.section}>
              <SectionTitle title={content('drugLookup.recentSearches')} />
              <RecentSearches
                onSearch={(query) => {
                  setSearchQuery(query);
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

        {showDrugCategories && selectedCategory && (
          <CategoryResults
            category={selectedCategory}
            searching={searching}
            results={searchResults}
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
