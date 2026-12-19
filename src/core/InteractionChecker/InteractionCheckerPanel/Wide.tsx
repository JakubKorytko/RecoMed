import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import Button from '@components/Button';
import ResultsSkeleton from '#app/InteractionChecker/ResultsSkeleton';
import ImportantInfo from '#app/InteractionChecker/ImportantInfo';
import SearchSection from '#app/InteractionChecker/SearchSection';
import SelectedDrugs from '#app/InteractionChecker/SelectedDrugs';
import InteractionResults from '#app/InteractionChecker/InteractionResults';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import useScrollToChecks from './useScrollToChecks';
import type { InteractionCheckerPanelViewProps } from './types';

function InteractionCheckerWide({
  embedded,
  onBack,
  search,
  selectedDrugs,
  onRemoveDrug,
  checking,
  onCheckInteractions,
  results,
}: InteractionCheckerPanelViewProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { scrollRef, onNotesLayout, onResultsLayout } =
    useScrollToChecks(checking);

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

      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator
        scrollBarTrackInset={{
          bottom: 28,
        }}
        contentContainerStyle={[
          styles.scrollContent,
          embedded ? styles.scrollContentEmbedded : null,
          embedded ? null : styles.wideCenter,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <SearchSection
          search={search}
          selectedDrugIds={selectedDrugs.map((d) => d.id.toString())}
        />

        <SelectedDrugs drugs={selectedDrugs} onRemove={onRemoveDrug} />

        {selectedDrugs.length >= 2 ? (
          <Button
            title={
              checking
                ? content('interactionChecker.checking')
                : content('interactionChecker.checkInteractions')
            }
            onPress={() => {
              void onCheckInteractions();
            }}
            loading={checking}
            fullWidth={!embedded}
            size="lg"
            variant="outline"
            textStyle={{ color: colors.primary[500] }}
            style={{
              ...(embedded
                ? { ...styles.checkButton, ...styles.checkButtonWide }
                : styles.checkButton),
              borderColor: colors.primary[500],
              backgroundColor: withAlpha(colors.primary[500], 'subtle'),
            }}
          />
        ) : null}

        <View onLayout={onNotesLayout}>
          <ImportantInfo
            results={results}
            containerStyle={styles.importantInfo}
          />
        </View>

        {checking ? <ResultsSkeleton /> : null}

        {results && !checking ? (
          <View onLayout={onResultsLayout}>
            <InteractionResults
              interactions={results.interactions}
              nonInteractionWarnings={results.nonInteractionWarnings}
              generalKnowledge={results.generalKnowledge}
              missingInteractionData={results.missingInteractionData}
            />
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

export default InteractionCheckerWide;
