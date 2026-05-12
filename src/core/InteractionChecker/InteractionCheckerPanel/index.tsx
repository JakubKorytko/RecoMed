import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Button from '@components/Button';
import InfoBanner from '@components/InfoBanner';
import { useModal } from '@src/context/ModalContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Sizes from '@src/theme/sizes';
import { callAPI } from '@api';
import useSearchHandler from '#app/Drugs/useSearchHandler';
import SearchSection from '#app/InteractionChecker/SearchSection';
import SelectedDrugs from '#app/InteractionChecker/SelectedDrugs';
import InteractionResults from '#app/InteractionChecker/InteractionResults';
import type { APITypes } from '@api';

type InteractionCheckerPanelProps = {
  embedded?: boolean;
  onBack?: () => void;
};

function InteractionCheckerPanel({
  embedded = false,
  onBack,
}: InteractionCheckerPanelProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { showModal } = useModal();
  const { content, contentGroup, language } = useContent();

  const [selectedDrugs, setSelectedDrugs] = useState<APITypes.Drugs.DrugInfo[]>(
    [],
  );
  const [checking, setChecking] = useState(false);
  const [interactions, setInteractions] = useState<
    APITypes.Drugs.InteractionResult[]
  >([]);
  const [nonInteractionWarnings, setNonInteractionWarnings] = useState<
    APITypes.Drugs.NonInteractionWarning[]
  >([]);
  const [hasChecked, setHasChecked] = useState(false);
  const [interactionCheckNotice, setInteractionCheckNotice] = useState<
    string | null
  >(null);

  const filterSearchResults = (
    results: APITypes.Drugs.DrugSearchResult[] | null,
  ) => {
    return results?.filter(
      (drug) => !selectedDrugs.some((s) => s.id === drug.id),
    );
  };

  const [searchModel, setSearchModel] = useSearchHandler(filterSearchResults);

  const handleCategorySelect = async (
    category: APITypes.Drugs.DrugCategory,
  ) => {
    setSearchModel((model) => ({
      ...model,
      category,
      query: '',
      searching: true,
    }));
    setInteractionCheckNotice(null);
    try {
      const { value: results } = await callAPI('drugs$getDrugsByCategory', {
        category,
      });
      const filtered = results?.filter(
        (drug) => !selectedDrugs.some((s) => s.id === drug.id),
      );
      setSearchModel((model) => ({ ...model, results: filtered ?? [] }));
    } catch (error) {
      console.error('Error fetching category:', error);
    } finally {
      setSearchModel((model) => ({
        ...model,
        searching: false,
      }));
    }
  };

  const handleClearCategory = () => {
    setSearchModel((model) => ({ ...model, results: [], category: null }));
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
    setSearchModel((model) => ({
      ...model,
      query: '',
      results: [],
    }));
    setHasChecked(false);
    setInteractions([]);
    setNonInteractionWarnings([]);
    setInteractionCheckNotice(null);
  };

  const handleRemoveDrug = (id: number) => {
    setSelectedDrugs((prev) => prev.filter((d) => d.id !== id));
    setHasChecked(false);
    setInteractions([]);
    setNonInteractionWarnings([]);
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
        externalId: drug.externalId || drug.setId || String(drug.id),
        setId: drug.setId || drug.externalId || String(drug.id),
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
          language,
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
      setNonInteractionWarnings(result.value?.nonInteractionWarnings ?? []);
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
    <View style={styles.container}>
      {embedded ? (
        <View
          style={[
            styles.embeddedHeader,
            { borderBottomColor: colors.border.default },
          ]}
        >
          <Text style={[styles.embeddedTitle, { color: colors.text.primary }]}>
            {content('interactionChecker.title')}
          </Text>
          {onBack ? (
            <TouchableOpacity onPress={onBack} hitSlop={10}>
              <Ionicons name="close" size={24} color={colors.text.secondary} />
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}

      {isWide ? (
        <View style={styles.wideTopSection}>
          <View style={styles.wideBannerRow}>
            <View style={styles.wideBannerItem}>
              <InfoBanner
                variant="info"
                title={content('interactionChecker.howToUse.title')}
                message={content('interactionChecker.howToUse.message')}
                containerStyle={styles.instructionsCardWide}
              />
            </View>
            <View style={styles.wideBannerItem}>
              <InfoBanner
                variant="warning"
                title={content('interactionChecker.disclaimer.title')}
                message={content('interactionChecker.disclaimer.message')}
                containerStyle={styles.disclaimerCardWide}
              />
            </View>
          </View>
        </View>
      ) : null}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          embedded ? styles.scrollContentEmbedded : null,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {!isWide ? (
          <InfoBanner
            variant="info"
            title={content('interactionChecker.howToUse.title')}
            message={content('interactionChecker.howToUse.message')}
            containerStyle={styles.instructionsCard}
          />
        ) : null}

        <SearchSection
          searchQuery={searchModel.query}
          onSearch={(query) => {
            setSearchModel((model) => ({ ...model, query }));
          }}
          searching={searchModel.searching}
          searchResults={searchModel.results}
          selectedCategory={searchModel.category}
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
            fullWidth={!embedded || !isWide}
            size="lg"
            style={
              embedded && isWide
                ? { ...styles.checkButton, ...styles.checkButtonWide }
                : styles.checkButton
            }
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

        {hasChecked && (
          <InteractionResults
            interactions={interactions}
            nonInteractionWarnings={nonInteractionWarnings}
          />
        )}

        {!isWide ? (
          <InfoBanner
            variant="warning"
            title={content('interactionChecker.disclaimer.title')}
            message={content('interactionChecker.disclaimer.message')}
            containerStyle={styles.disclaimerCard}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  embeddedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
    borderBottomWidth: 1,
  },
  embeddedTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  wideTopSection: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.md,
  },
  wideBannerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.md,
    alignItems: 'flex-start',
  },
  wideBannerItem: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 320,
    minWidth: 280,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  scrollContentEmbedded: {
    paddingTop: Sizes.spacing.md,
  },
  instructionsCard: {
    marginBottom: Sizes.spacing.lg,
  },
  instructionsCardWide: {
    marginBottom: 0,
    width: '100%',
  },
  checkButton: {
    marginBottom: Sizes.spacing.xl,
  },
  checkButtonWide: {
    alignSelf: 'flex-start',
  },
  quickCheckCard: {
    marginBottom: Sizes.spacing.lg,
  },
  disclaimerCard: {
    marginTop: Sizes.spacing.lg,
  },
  disclaimerCardWide: {
    marginTop: 0,
    width: '100%',
  },
});

export default InteractionCheckerPanel;
