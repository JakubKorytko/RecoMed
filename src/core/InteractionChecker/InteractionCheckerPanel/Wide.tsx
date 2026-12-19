import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import Button from '@components/Button';
import InfoBanner from '@components/InfoBanner';
import SearchSection from '#app/InteractionChecker/SearchSection';
import SelectedDrugs from '#app/InteractionChecker/SelectedDrugs';
import InteractionResults from '#app/InteractionChecker/InteractionResults';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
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

      <View
        style={[styles.wideTopSection, embedded ? null : styles.wideCenter]}
      >
        <View style={styles.wideBannerRow}>
          <View style={styles.wideBannerItem}>
            <InfoBanner
              muted
              variant="info"
              title={content('interactionChecker.howToUse.title')}
              message={content('interactionChecker.howToUse.message')}
              containerStyle={styles.instructionsCardWide}
            />
          </View>
          <View style={styles.wideBannerItem}>
            <InfoBanner
              muted
              variant="warning"
              title={content('interactionChecker.disclaimer.title')}
              message={content('interactionChecker.disclaimer.message')}
              containerStyle={styles.disclaimerCardWide}
            />
          </View>
        </View>
      </View>

      <ScrollView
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

        {results?.notice ? (
          <InfoBanner
            muted
            plain
            variant="info"
            title={content('interactionChecker.quickCheck.title')}
            message={results.notice}
            containerStyle={styles.quickCheckCard}
          />
        ) : null}

        {results ? (
          <InteractionResults
            interactions={results.interactions}
            nonInteractionWarnings={results.nonInteractionWarnings}
            generalKnowledge={results.generalKnowledge}
            missingInteractionData={results.missingInteractionData}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

export default InteractionCheckerWide;
