import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Button from '@components/Button';
import Header from '@components/Header';
import InfoBanner from '@components/InfoBanner';
import SearchSection from '#app/InteractionChecker/SearchSection';
import SelectedDrugs from '#app/InteractionChecker/SelectedDrugs';
import InteractionResults from '#app/InteractionChecker/InteractionResults';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import { useModal } from '@src/context/ModalContext';
import { callAPI } from '@api';
import type { APITypes } from '@api';

function InteractionCheckerScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();

  const [selectedDrugs, setSelectedDrugs] = useState<APITypes.Drugs.DrugInfo[]>(
    [],
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<APITypes.Drugs.DrugInfo[]>(
    [],
  );
  const [searching, setSearching] = useState(false);
  const [checking, setChecking] = useState(false);
  const [interactions, setInteractions] = useState<
    APITypes.Drugs.InteractionResult[]
  >([]);
  const [hasChecked, setHasChecked] = useState(false);
  const [interactionCheckNotice, setInteractionCheckNotice] = useState<
    string | null
  >(null);
  const [selectedCategory, setSelectedCategory] =
    useState<APITypes.Drugs.DrugCategory | null>(null);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRequestIdRef = useRef(0);

  const handleSearch = async (query: string) => {
    setSelectedCategory(null);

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
      const filtered = results?.filter(
        (drug) => !selectedDrugs.some((s) => s.id === drug.id),
      );
      setSearchResults(filtered ?? []);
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
  }, [searchQuery, selectedDrugs]);

  const handleCategorySelect = async (
    category: APITypes.Drugs.DrugCategory,
  ) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setInteractionCheckNotice(null);
    setSearching(true);
    try {
      const { value: results } = await callAPI('drugs$getDrugsByCategory', {
        category,
      });
      const filtered = results?.filter(
        (drug) => !selectedDrugs.some((s) => s.id === drug.id),
      );
      setSearchResults(filtered ?? []);
    } catch (error) {
      console.error('Error fetching category:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleClearCategory = () => {
    setSelectedCategory(null);
    setSearchResults([]);
    setInteractionCheckNotice(null);
  };

  const handleAddDrug = (drug: APITypes.Drugs.DrugInfo) => {
    if (selectedDrugs.length >= 5) {
      showModal({
        title: content('interactionChecker.limitReached.title'),
        message: content('interactionChecker.limitReached.message'),
        icon: 'alert-circle',
        iconColor: colors.warning,
        buttons: [{ text: 'OK', primary: true }],
      });
      return;
    }
    setSelectedDrugs((prev) => [...prev, drug]);
    setSearchQuery('');
    setSearchResults([]);
    setHasChecked(false);
    setInteractions([]);
    setInteractionCheckNotice(null);
  };

  const handleRemoveDrug = (id: number) => {
    setSelectedDrugs((prev) => prev.filter((d) => d.id !== id));
    setHasChecked(false);
    setInteractions([]);
    setInteractionCheckNotice(null);
  };

  const handleCheckInteractions = async () => {
    if (selectedDrugs.length < 2) {
      showModal({
        title: content('interactionChecker.selectMoreDrugs.title'),
        message: content('interactionChecker.selectMoreDrugs.message'),
        icon: 'medical',
        iconColor: colors.primary[500],
        buttons: [{ text: 'OK', primary: true }],
      });
      return;
    }

    setChecking(true);
    setInteractionCheckNotice(null);

    try {
      const selectedDrugPayload = selectedDrugs.map((drug) => ({
        provider: drug.source || (drug.setId ? 'dailymed' : 'local'),
        externalId: drug.externalId || String(drug.id),
        setId: drug.setId,
        name: drug.name,
        title: drug.title || drug.name,
        detailUrl: drug.detailUrl || undefined,
        leafletUrl: drug.leafletUrl || undefined,
        genericName: drug.genericName,
        manufacturer: drug.manufacturer,
        dosageForm: drug.dosageForm,
        publishedDate: drug.publishedDate,
        nameType: drug.nameType,
        indications: drug.indications,
        contraindications: drug.contraindications,
        sideEffects: drug.sideEffects,
        interactions: drug.interactions,
        labelSummary:
          drug.labelSummary && typeof drug.labelSummary === 'object'
            ? {
                ...drug.labelSummary,
              }
            : undefined,
      }));

      const result = await callAPI('drugs$checkInteractions', {
        body: {
          drugs: selectedDrugPayload,
        },
      });
      const recommendations = contentGroup(
        'interactionChecker.recommendations',
      );
      const interactionResults: APITypes.Drugs.InteractionResult[] = (
        result.value?.interactions ?? []
      ).map((int) => {
        let recommendation: string;
        if (int.severity === 'severe') {
          recommendation = recommendations.severe;
        } else if (int.severity === 'moderate') {
          recommendation = recommendations.moderate;
        } else {
          recommendation = recommendations.mild;
        }
        return {
          drug1: int.drug1,
          drug2: int.drug2,
          severity: int.severity,
          description: int.description,
          recommendation,
        };
      });
      setInteractions(interactionResults);
      setHasChecked(true);
      setInteractionCheckNotice(
        [result.value?.summary, result.value?.disclaimer]
          .filter(Boolean)
          .join('\n\n') || null,
      );
    } catch (error) {
      console.error('Error checking interactions:', error);
      showModal({
        title: content('interactionChecker.error.title'),
        message: content('interactionChecker.error.message'),
        icon: 'alert-circle',
        iconColor: colors.error,
        buttons: [{ text: 'OK', primary: true }],
      });
    } finally {
      setChecking(false);
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('interactionChecker.title')}
        showBack
        onBack={() => router.back()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <InfoBanner
          variant="info"
          title={content('interactionChecker.howToUse.title')}
          message={content('interactionChecker.howToUse.message')}
          containerStyle={styles.instructionsCard}
        />

        <SearchSection
          searchQuery={searchQuery}
          onSearch={(query) => {
            setSearchQuery(query);
          }}
          searching={searching}
          searchResults={searchResults}
          selectedCategory={selectedCategory}
          onCategorySelect={(category) => void handleCategorySelect(category)}
          onClearCategory={handleClearCategory}
          onAddDrug={handleAddDrug}
          selectedDrugIds={selectedDrugs.map((d) => d.id.toString())}
        />

        <SelectedDrugs
          drugs={selectedDrugs}
          onRemove={(id) => handleRemoveDrug(id)}
        />

        {selectedDrugs.length >= 2 && (
          <Button
            title={
              checking
                ? content('interactionChecker.checking')
                : content('interactionChecker.checkInteractions')
            }
            onPress={() => {
              void handleCheckInteractions();
            }}
            loading={checking}
            fullWidth
            size="lg"
            style={styles.checkButton}
          />
        )}

        {interactionCheckNotice ? (
          <InfoBanner
            variant="info"
            title={content('interactionChecker.quickCheck.title')}
            message={interactionCheckNotice}
            containerStyle={styles.quickCheckCard}
          />
        ) : null}

        {hasChecked && <InteractionResults interactions={interactions} />}

        <InfoBanner
          variant="warning"
          title={content('interactionChecker.disclaimer.title')}
          message={content('interactionChecker.disclaimer.message')}
          containerStyle={styles.disclaimerCard}
        />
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
  instructionsCard: {
    marginBottom: Sizes.spacing.lg,
  },
  checkButton: {
    marginBottom: Sizes.spacing.xl,
  },
  quickCheckCard: {
    marginBottom: Sizes.spacing.lg,
  },
  disclaimerCard: {
    marginTop: Sizes.spacing.lg,
  },
});

export default InteractionCheckerScreen;
