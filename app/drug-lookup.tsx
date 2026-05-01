import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Share, StyleSheet, View } from 'react-native';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import LoadingSpinner from '@components/LoadingSpinner';
import SearchBar from '@components/SearchBar';
import SectionTitle from '@components/SectionTitle';
import EmptyState from '@components/EmptyState';
import DrugDetail from '#app/DrugLookup/DrugDetail';
import RecentSearches from '#app/DrugLookup/RecentSearches';
import CategoriesGrid from '#app/DrugLookup/CategoriesGrid';
import CategoryResults from '#app/DrugLookup/CategoryResults';
import InteractionCheckerCard from '#app/DrugLookup/InteractionCheckerCard';
import DrugList from '#app/DrugLookup/DrugList';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import { useModal } from '@src/context/ModalContext';
import { APIStatus, callAPI, useAPI } from '@api';
import type { APITypes } from '@api';

function DrugLookupScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();
  const share = contentGroup('drugLookup.share');
  const prescribingInfo = contentGroup('drugLookup.prescribingInfo');
  const searchResultsContent = contentGroup('drugLookup.searchResults');

  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<APITypes.Drugs.DrugInfo[]>(
    [],
  );
  const { value: allDrugs, status: allDrugsStatus } = useAPI(
    'drugs$getAllDrugs',
    { placeholder: [] },
  );
  const [selectedDrug, setSelectedDrug] =
    useState<APITypes.Drugs.DrugInfo | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<APITypes.Drugs.DrugCategory | null>(null);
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

  const handleSearch = async (
    query: string,
    options?: { persistRecent?: boolean },
  ) => {
    setSearchQuery(query);
    setSelectedCategory(null);

    if (query.length < 1) {
      setSearchResults([]);
      return;
    }

    setSearching(true);
    try {
      const { value: results } = await callAPI('drugs$searchDrugs', { query });
      setSearchResults(results ?? []);
      if (options?.persistRecent) {
        await persistRecentSearch(query);
      }
    } catch (error) {
      console.error('Error searching drugs:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleDrugSelect = (drug: APITypes.Drugs.DrugInfo) => {
    setSelectedDrug(drug);
    setSearchQuery('');
    setSearchResults([]);
    void persistRecentSearch(drug.name);
  };

  const handleCloseDrugDetail = () => {
    setSelectedDrug(null);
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

  const handleShareDrug = async (drug: APITypes.Drugs.DrugInfo) => {
    try {
      await Share.share({
        title: drug.name,
        message: content('drugLookup.share.message', drug),
      });
    } catch (_) {
      showModal({
        title: share.successTitle,
        message: share.successMessage,
        icon: 'share-outline',
        iconColor: colors.success,
        buttons: [{ text: share.ok, primary: true }],
      });
    }
  };

  const handlePrescribingInfo = (drug: APITypes.Drugs.DrugInfo) => {
    const message = content('drugLookup.prescribingInfo.message', drug);
    showModal({
      title: `${drug.name} - ${content('drugLookup.prescribingInfo.fullPrescribingInformation')}`,
      message,
      icon: 'document-text',
      iconColor: colors.primary[500],
      buttons: [
        {
          text: prescribingInfo.downloadPDF,
          onPress: () =>
            showModal({
              title: prescribingInfo.downloadSuccessTitle,
              message: prescribingInfo.downloadSuccessMessage,
              icon: 'checkmark-circle',
              iconColor: colors.success,
              buttons: [{ text: share.ok, primary: true }],
            }),
        },
        { text: prescribingInfo.close, style: 'cancel' },
      ],
    });
  };

  const safeAllDrugs = allDrugs ?? [];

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
              void handleSearch(text);
            }}
            onSubmit={() => {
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
          !selectedDrug &&
          !selectedCategory && (
            <EmptyState
              icon="search-outline"
              title={searchResultsContent.noResults}
              description={searchResultsContent.noResultsDescription}
            />
          )}

        {searchResults.length > 0 && !selectedDrug && !selectedCategory && (
          <DrugList drugs={searchResults} onDrugSelect={handleDrugSelect} />
        )}

        {selectedDrug && (
          <DrugDetail
            drug={selectedDrug}
            onClose={handleCloseDrugDetail}
            onPrescribingInfo={handlePrescribingInfo}
            onShare={(drug) => {
              void handleShareDrug(drug);
            }}
          />
        )}

        {!selectedDrug && searchQuery.length === 0 && !selectedCategory && (
          <>
            <View style={styles.section}>
              <SectionTitle title={content('drugLookup.recentSearches')} />
              <RecentSearches
                onSearch={(query) => {
                  void handleSearch(query, { persistRecent: true });
                }}
                onDeleteSearch={(query) => {
                  void removeRecentSearch(query);
                }}
                refreshTrigger={recentSearchesRefreshKey}
              />
            </View>
            <View style={styles.section}>
              <SectionTitle title={content('drugLookup.browseByCategory')} />
              <CategoriesGrid
                onCategorySelect={(category) => {
                  void handleCategorySelect(category);
                }}
              />
            </View>
            <View style={styles.section}>
              <SectionTitle title={content('drugLookup.allMedications')} />
              <ApiStatusView
                status={allDrugsStatus}
                placeholderItemStyle={{ minHeight: 280, borderRadius: 18 }}
              >
                <DrugList
                  drugs={safeAllDrugs}
                  showLimit={8}
                  onDrugSelect={handleDrugSelect}
                />
              </ApiStatusView>
            </View>
            <InteractionCheckerCard />
          </>
        )}

        {selectedCategory && !selectedDrug && (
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
