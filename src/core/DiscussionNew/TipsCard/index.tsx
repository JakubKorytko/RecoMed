import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';

function TipsCard() {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const tips = contentGroup('discussions.new.tips');

  return (
    <Card
      style={[
        styles.tipsCard,
        {
          backgroundColor: withAlpha(colors.warning, 'subtle'),
          borderColor: withAlpha(colors.warning, 'strong'),
        },
      ]}
    >
      <View style={styles.tipsHeader}>
        <Ionicons name="bulb-outline" size={20} color={colors.warning} />
        <Text style={[styles.tipsTitle, { color: colors.warning }]}>
          {content('discussions.new.tipsTitle')}
        </Text>
      </View>
      <View style={styles.tipsList}>
        <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
          • {tips.beSpecific}
        </Text>
        <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
          • {tips.referenceStudies}
        </Text>
        <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
          • {tips.askQuestions}
        </Text>
        <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
          • {tips.shareExperience}
        </Text>
      </View>
    </Card>
  );
}

export default TipsCard;
