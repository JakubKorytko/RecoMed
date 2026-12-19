import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Reveal from '@components/Reveal';
import SectionTitle from '@components/SectionTitle';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import { useTheme } from '@src/context/ThemeContext';
import { FOCUS_TRANSITION } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';
import type { SectionCardProps } from './types';

function SectionCard({
  index,
  title,
  optional = false,
  accentColor,
  children,
}: SectionCardProps) {
  const { colors } = useTheme();
  const { labels } = useCaseNew();
  const playEntrance = useCascadeOnce('case-new');

  return (
    <Reveal index={index} play={playEntrance}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: colors.background.card,
            borderColor: accentColor
              ? withAlpha(accentColor, 'intense')
              : colors.border.default,
          },
          FOCUS_TRANSITION,
        ]}
      >
        {title ? (
          <View style={styles.header}>
            <SectionTitle title={title} containerStyle={styles.title} />
            {optional ? (
              <Text style={[styles.optional, { color: colors.text.tertiary }]}>
                {labels.optionalLabel}
              </Text>
            ) : null}
          </View>
        ) : null}
        {children}
      </Animated.View>
    </Reveal>
  );
}

export default SectionCard;
