import React, { useState } from 'react';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { callAPI } from '@api';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useSearchHandler from '#app/Drugs/useSearchHandler';
import InteractionCheckerWide from './Wide';
import InteractionCheckerCompact from './Compact';
import buildSelectedDrugsForInteractionCheck from './buildSelectedDrugsForInteractionCheck';
import type { APITypes } from '@api';
import type {
  InteractionCheckResponse,
  InteractionCheckerPanelProps,
  InteractionCheckerPanelViewProps,
} from './types';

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
  const [generalKnowledge, setGeneralKnowledge] = useState<string[]>([]);
  const [missingInteractionData, setMissingInteractionData] = useState<
    string[]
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
    let list: APITypes.Drugs.DrugInfo[] = [];
    try {
      const response = await callAPI('drugs$getDrugsByCategory', {
        category,
      });
      const value = response.value;
      if (value !== null) {
        list = value;
      }
      const filtered = list.filter(
        (drug) => !selectedDrugs.some((s) => s.id === drug.id),
      );
      setSearchModel((model) => ({ ...model, results: filtered }));
    } catch (error) {
      console.error('Error fetching category:', error);
    }
    setSearchModel((model) => ({
      ...model,
      searching: false,
    }));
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
        buttons: [{ text: content('common.ok'), primary: true }],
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
    setGeneralKnowledge([]);
    setMissingInteractionData([]);
    setInteractionCheckNotice(null);
  };

  const handleRemoveDrug = (id: number) => {
    setSelectedDrugs((prev) => prev.filter((d) => d.id !== id));
    setHasChecked(false);
    setInteractions([]);
    setNonInteractionWarnings([]);
    setGeneralKnowledge([]);
    setMissingInteractionData([]);
    setInteractionCheckNotice(null);
  };

  const handleCheckInteractions = async () => {
    if (selectedDrugs.length < 2) {
      showModal({
        title: content('interactionChecker.selectMoreDrugs.title'),
        message: content('interactionChecker.selectMoreDrugs.message'),
        icon: 'medical',
        iconColor: colors.primary[500],
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }

    setChecking(true);
    setInteractionCheckNotice(null);
    const selectedDrugPayload =
      buildSelectedDrugsForInteractionCheck(selectedDrugs);

    let result: InteractionCheckResponse | null = null;
    try {
      result = (await callAPI('drugs$checkInteractions', {
        body: {
          language,
          drugs: selectedDrugPayload,
        },
      })) as InteractionCheckResponse;
    } catch (error) {
      console.error('Error checking interactions:', error);
      showModal({
        title: content('interactionChecker.error.title'),
        message: content('interactionChecker.error.message'),
        icon: 'alert-circle',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }

    if (!result) {
      setChecking(false);
      return;
    }

    const recommendations = contentGroup('interactionChecker.recommendations');
    const resultValue = result.value;
    const interactions = resultValue?.interactions ?? [];
    const interactionResults: APITypes.Drugs.InteractionResult[] =
      interactions.map((int) => {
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
    setNonInteractionWarnings(resultValue?.nonInteractionWarnings ?? []);
    setGeneralKnowledge(resultValue?.generalKnowledge ?? []);
    setMissingInteractionData(resultValue?.missingInteractionData ?? []);
    setHasChecked(true);
    const noticeParts: string[] = [];
    if (resultValue?.summary) {
      noticeParts.push(resultValue.summary);
    }
    if (resultValue?.disclaimer) {
      noticeParts.push(resultValue.disclaimer);
    }
    setInteractionCheckNotice(
      noticeParts.length > 0 ? noticeParts.join('\n\n') : null,
    );
    setChecking(false);
  };

  const viewProps: InteractionCheckerPanelViewProps = {
    embedded,
    onBack,
    search: {
      query: searchModel.query,
      onSearch: (query) => {
        setSearchModel((model) => ({ ...model, query }));
      },
      searching: searchModel.searching,
      results: searchModel.results,
      category: searchModel.category,
      onCategorySelect: (category) => {
        void handleCategorySelect(category);
      },
      onClearCategory: handleClearCategory,
      onAddDrug: handleAddDrug,
    },
    selectedDrugs,
    onRemoveDrug: handleRemoveDrug,
    checking,
    onCheckInteractions: () => {
      void handleCheckInteractions();
    },
    results: hasChecked
      ? {
          interactions,
          nonInteractionWarnings,
          generalKnowledge,
          missingInteractionData,
          notice: interactionCheckNotice,
        }
      : null,
  };

  if (isWide) {
    return <InteractionCheckerWide {...viewProps} />;
  }

  return <InteractionCheckerCompact {...viewProps} />;
}

export default InteractionCheckerPanel;
