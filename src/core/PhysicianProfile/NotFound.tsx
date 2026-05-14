import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Header from '@components/Header';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { PhysicianProfileNotFoundProps } from './types';

function PhysicianProfileNotFound({ onBack }: PhysicianProfileNotFoundProps) {
  const { content } = useContent();
  const { colors } = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('physician.notFound.title')}
        showBack
        onBack={onBack}
      />
      <View style={styles.errorContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={64}
          color={colors.neutral[500]}
        />
        <Text style={[styles.errorText, { color: colors.text.secondary }]}>
          {content('physician.notFound.message')}
        </Text>
      </View>
    </View>
  );
}

export default PhysicianProfileNotFound;
