import React, { useState } from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { callAPI } from '@api';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useSearchHandler from '#app/Drugs/useSearchHandler';
import InteractionCheckerWide from './Wide';
import InteractionCheckerCompact from './Compact';
import type { APITypes } from '@api';
import type { InteractionCheckerPanelViewProps } from './types';

type InteractionCheckerPanelProps = {
  embedded?: boolean;
  onBack?: () => void;
};

function InteractionCheckerPanel({
  embedded = false,
  onBack,
}: InteractionCheckerPanelProps) {
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup, language } = useContent();
  const { isWide } = useResponsiveLayout();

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

  const viewProps: InteractionCheckerPanelViewProps = {
    embedded,
    onBack,
    colors,
    content,
    searchQuery: searchModel.query,
    searching: searchModel.searching,
    searchResults: searchModel.results,
    selectedCategory: searchModel.category,
    selectedDrugs,
    checking,
    interactions,
    nonInteractionWarnings,
    hasChecked,
    interactionCheckNotice,
    onSearch: (query) => {
      setSearchModel((model) => ({ ...model, query }));
    },
    onCategorySelect: (category) => {
      void handleCategorySelect(category);
    },
    onClearCategory: handleClearCategory,
    onAddDrug: handleAddDrug,
    onRemoveDrug: handleRemoveDrug,
    onCheckInteractions: () => {
      void handleCheckInteractions();
    },
  };

  if (isWide) {
    return <InteractionCheckerWide {...viewProps} />;
  }

  return <InteractionCheckerCompact {...viewProps} />;
}

export default InteractionCheckerPanel;
