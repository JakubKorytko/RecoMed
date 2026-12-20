import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

// Written as an escape to keep the source ASCII.
const BULLET = '\u2022';

function GuidanceCard() {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const tips = Object.values(contentGroup('discussions.new.tips'));

  return (
    <Interactive
      style={styles.dimmed}
      hoverStyle={styles.revealed}
      pressedScale={1}
    >
      <View style={styles.tips}>
        {tips.map((tip) => (
          <Text
            key={tip}
            style={[styles.tip, { color: colors.text.secondary }]}
          >
            {BULLET} {tip}
          </Text>
        ))}
      </View>
      <View style={[styles.divider, { borderTopColor: colors.border.default }]}>
        <Text style={[styles.guidelinesTitle, { color: colors.text.primary }]}>
          {content('discussions.new.communityGuidelines')}
        </Text>
        <Text style={[styles.guidelines, { color: colors.text.tertiary }]}>
          {content('discussions.new.guidelinesText')}
        </Text>
      </View>
    </Interactive>
  );
}

export default GuidanceCard;
