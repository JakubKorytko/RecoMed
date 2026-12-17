import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { InteractionCheckerCardProps } from './types';

function InteractionCheckerCard({
  onPress,
  style,
}: InteractionCheckerCardProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { contentGroup } = useContent();
  const checker = contentGroup('drugLookup.interactionChecker');

  const handlePress =
    onPress ?? (() => router.push('/tools/interaction-checker'));

  return (
    <Card
      style={[
        styles.card,
        isWide ? styles.cardWide : null,
        style,
        {
          backgroundColor: 'transparent',
          borderColor: colors.border.light,
        },
      ]}
    >
      <View style={styles.header}>
        <Ionicons
          name="git-compare-outline"
          size={24}
          color={colors.primary[400]}
        />
        <View style={styles.text}>
          <Text style={[styles.title, { color: colors.text.primary }]}>
            {checker.title}
          </Text>
          <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
            {checker.subtitle}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.button,
          isWide ? styles.buttonWide : null,
          { borderColor: colors.primary[500] },
        ]}
        onPress={handlePress}
      >
        <Text style={[styles.buttonText, { color: colors.primary[400] }]}>
          {checker.button}
        </Text>
        <Ionicons name="arrow-forward" size={18} color={colors.primary[400]} />
      </TouchableOpacity>
    </Card>
  );
}

export default InteractionCheckerCard;
