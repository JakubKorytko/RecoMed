import React from 'react';
import { Text } from 'react-native';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

function GuidelinesCard() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={[
        styles.guidelinesCard,
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <Text style={[styles.guidelinesTitle, { color: colors.text.primary }]}>
        {content('discussions.new.communityGuidelines')}
      </Text>
      <Text style={[styles.guidelinesText, { color: colors.text.tertiary }]}>
        {content('discussions.new.guidelinesText')}
      </Text>
    </Card>
  );
}

export default GuidelinesCard;
