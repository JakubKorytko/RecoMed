import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Button from '@components/Button';
import Header from '@components/Header';
import InfoBanner from '@components/InfoBanner';
import ApiStatusView from '@components/ApiStatusView';
import SearchSection from '#app/InteractionChecker/SearchSection';
import SelectedDrugs from '#app/InteractionChecker/SelectedDrugs';
import InteractionResults from '#app/InteractionChecker/InteractionResults';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import { useModal } from '@src/context/ModalContext';
import { callAPI, useAPI } from '@api';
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
  const { value: allDrugs, status: allDrugsStatus } = useAPI(
    'drugs$getAllDrugs',
    { placeholder: [] },
  );
  const [searching, setSearching] = useState(false);
  const [checking, setChecking] = useState(false);
  const [interactions, setInteractions] = useState<
    APITypes.Drugs.InteractionResult[]
  >([]);
  const [hasChecked, setHasChecked] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<APITypes.Drugs.DrugCategory | null>(null);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setSelectedCategory(null);

    if (query.length < 1) {
      setSearchResults([]);
      return;
    }

    setSearching(true);
    try {
      const { value: results } = await callAPI('drugs$searchDrugs', { query });
      const filtered = results?.filter(
        (drug) => !selectedDrugs.some((s) => s.id === drug.id),
      );
      setSearchResults(filtered ?? []);
    } catch (error) {
      console.error('Error searching drugs:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleCategorySelect = async (
    category: APITypes.Drugs.DrugCategory,
  ) => {
    setSelectedCategory(category);
    setSearchQuery('');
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
  };

  const handleRemoveDrug = (id: number) => {
    setSelectedDrugs((prev) => prev.filter((d) => d.id !== id));
    setHasChecked(false);
    setInteractions([]);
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

    try {
      const result = await callAPI('drugs$checkInteractions', {
        body: {
          drugIds: selectedDrugs.map((d) => d.id.toString()),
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

  const availableDrugs = allDrugs.filter(
    (drug) => !selectedDrugs.some((s) => s.id === drug.id),
  );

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

        <ApiStatusView
          status={allDrugsStatus}
          placeholderItemStyle={{ minHeight: 380, borderRadius: 18 }}
        >
          <>
            <SearchSection
              searchQuery={searchQuery}
              onSearch={(query) => void handleSearch(query)}
              searching={searching}
              searchResults={searchResults}
              selectedCategory={selectedCategory}
              onCategorySelect={(category) =>
                void handleCategorySelect(category)
              }
              onClearCategory={handleClearCategory}
              onAddDrug={handleAddDrug}
              selectedDrugIds={selectedDrugs.map((d) => d.id.toString())}
              availableDrugs={availableDrugs}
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

            {hasChecked && <InteractionResults interactions={interactions} />}
          </>
        </ApiStatusView>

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
  disclaimerCard: {
    marginTop: Sizes.spacing.lg,
  },
});

export default InteractionCheckerScreen;
