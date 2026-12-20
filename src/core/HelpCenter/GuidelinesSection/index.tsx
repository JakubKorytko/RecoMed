import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import SectionTitle from '@components/SectionTitle';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';

function GuidelinesSection() {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const guidelines = contentGroup('helpCenter.communityGuidelines');
  const rules = Object.values(guidelines.rules);

  return (
    <View style={styles.section}>
      <SectionTitle title={guidelines.title} />
      <Card style={styles.card}>
        {rules.map((rule, index) => (
          <View key={rule} style={styles.row}>
            <View
              style={[
                styles.badge,
                { backgroundColor: withAlpha(colors.primary[500], 'medium') },
              ]}
            >
              <Text style={[styles.badgeText, { color: colors.primary[500] }]}>
                {index + 1}
              </Text>
            </View>
            <Text style={[styles.rule, { color: colors.text.primary }]}>
              {rule}
            </Text>
          </View>
        ))}
      </Card>
    </View>
  );
}

export default GuidelinesSection;
