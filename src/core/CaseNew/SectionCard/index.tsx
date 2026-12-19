import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { SectionCardProps } from './types';

function SectionCard({
  title,
  optional = false,
  accentColor,
  children,
}: SectionCardProps) {
  const { colors } = useTheme();
  const { labels } = useCaseNew();

  return (
    <Card
      style={[
        styles.card,
        accentColor && { borderColor: withAlpha(accentColor, 'intense') },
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
    </Card>
  );
}

export default SectionCard;
