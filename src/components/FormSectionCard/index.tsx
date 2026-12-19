import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Reveal from '@components/Reveal';
import SectionTitle from '@components/SectionTitle';
import { useContent } from '@src/context/ContentContext';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import { useTheme } from '@src/context/ThemeContext';
import { FOCUS_TRANSITION, scalePulse } from '@src/theme/animations';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { FormSectionCardProps } from './types';

const COUNTER_POP = scalePulse({ peak: 1.25, durationMs: 220 });

// Card for one block of a form; blocks enter in a cascade once per session and key.
function FormSectionCard({
  cascadeKey,
  index,
  title,
  optional = false,
  counter,
  counterAccent = false,
  accentColor,
  children,
}: FormSectionCardProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const playEntrance = useCascadeOnce(cascadeKey);
  const hasMeta = optional || counter !== undefined;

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
            {hasMeta ? (
              <View style={styles.meta}>
                {counter === undefined ? null : (
                  <Animated.Text
                    key={counter}
                    style={[
                      styles.metaText,
                      {
                        color: counterAccent
                          ? colors.primary[500]
                          : colors.text.secondary,
                      },
                      COUNTER_POP,
                    ]}
                  >
                    {counter}
                  </Animated.Text>
                )}
                {optional ? (
                  <Text
                    style={[styles.metaText, { color: colors.text.tertiary }]}
                  >
                    {content('common.optional')}
                  </Text>
                ) : null}
              </View>
            ) : null}
          </View>
        ) : null}
        {children}
      </Animated.View>
    </Reveal>
  );
}

export default FormSectionCard;
