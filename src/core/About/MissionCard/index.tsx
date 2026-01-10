import React from 'react';
import { Text } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

function MissionCard() {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const mission = contentGroup('about.mission');

  return (
    <Card
      style={[
        styles.card,
        {
          backgroundColor: colors.primary[500] + '10',
          borderColor: colors.primary[500] + '30',
        },
      ]}
    >
      <Text style={[styles.title, { color: colors.primary[500] }]}>
        {mission.title}
      </Text>
      <Text style={[styles.text, { color: colors.text.secondary }]}>
        {mission.text}
      </Text>
    </Card>
  );
}

export default MissionCard;
