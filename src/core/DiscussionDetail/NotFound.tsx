import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Header from '@components/Header';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

function DiscussionNotFound() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('discussions.notFound.title')}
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
          {content('discussions.notFound.message')}
        </Text>
      </View>
    </View>
  );
}

export default DiscussionNotFound;
