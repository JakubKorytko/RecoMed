import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

function CaseNotFound() {
  const { colors } = useTheme();
  const router = useAppRouter();
  const { content } = useContent();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('cases.caseNotFound')}
        showBack
        onBack={() => router.back()}
      />
      <View style={styles.errorContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={64}
          color={colors.neutral[500]}
        />
        <Text style={[styles.errorText, { color: colors.text.secondary }]}>
          {content('cases.caseNotFoundMessage')}
        </Text>
      </View>
    </View>
  );
}

export default CaseNotFound;
