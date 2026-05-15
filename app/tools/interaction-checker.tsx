import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import InteractionCheckerPanel from '#app/InteractionChecker/InteractionCheckerPanel';

function InteractionCheckerScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('interactionChecker.title')}
        showBack
        onBack={() => router.back()}
      />
      <InteractionCheckerPanel />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default InteractionCheckerScreen;
