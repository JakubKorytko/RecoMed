import React from 'react';
import { Text } from 'react-native';
import Card from '@components/Card';
import InfoBanner from '@components/InfoBanner';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

function NoInteractionsBanner() {
  const { content } = useContent();

  return (
    <InfoBanner
      variant="success"
      title={content('interactionChecker.noInteractionsFound.title')}
      message={content('interactionChecker.noInteractionsFound.message')}
      icon="checkmark-circle"
      containerStyle={styles.noInteractions}
    />
  );
}

function GeneralKnowledgeCard({ notes }: { notes: string[] }) {
  const { colors } = useTheme();
  const { content } = useContent();

  if (notes.length === 0) return null;

  return (
    <Card style={styles.warningCard}>
      <Text style={[styles.warningTitle, { color: colors.text.primary }]}>
        {content('interactionChecker.generalKnowledge.title')}
      </Text>
      <Text
        style={[styles.warningDescription, { color: colors.text.tertiary }]}
      >
        {content('interactionChecker.generalKnowledge.message')}
      </Text>
      {notes.map((note) => (
        <Text
          key={note}
          style={[styles.warningDescription, { color: colors.text.secondary }]}
        >
          {note}
        </Text>
      ))}
    </Card>
  );
}

export { GeneralKnowledgeCard, NoInteractionsBanner };
