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
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { InteractionCheckerPanelViewProps } from './types';

function InteractionCheckerWide({
  embedded,
  onBack,
  searchQuery,
  searching,
  searchResults,
  selectedCategory,
  selectedDrugs,
  checking,
  interactions,
  nonInteractionWarnings,
  generalKnowledge,
  missingInteractionData,
  hasChecked,
  interactionCheckNotice,
  onSearch,
  onCategorySelect,
  onClearCategory,
  onAddDrug,
  onRemoveDrug,
  onCheckInteractions,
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

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator
        scrollBarTrackInset={{
          bottom: 28,
        }}
        contentContainerStyle={[
          styles.scrollContent,
          embedded ? styles.scrollContentEmbedded : null,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <SearchSection
          searchQuery={searchQuery}
          onSearch={onSearch}
          searching={searching}
          searchResults={searchResults}
          selectedCategory={selectedCategory}
          onCategorySelect={(category) => void onCategorySelect(category)}
          onClearCategory={onClearCategory}
          onAddDrug={onAddDrug}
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
            style={
              embedded
                ? { ...styles.checkButton, ...styles.checkButtonWide }
                : styles.checkButton
            }
          />
        ) : null}

        {interactionCheckNotice ? (
          <InfoBanner
            variant="info"
            title={content('interactionChecker.quickCheck.title')}
            message={interactionCheckNotice}
            containerStyle={styles.quickCheckCard}
          />
        ) : null}

        {hasChecked ? (
          <InteractionResults
            interactions={interactions}
            nonInteractionWarnings={nonInteractionWarnings}
            generalKnowledge={generalKnowledge}
            missingInteractionData={missingInteractionData}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

export default InteractionCheckerWide;
