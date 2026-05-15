import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import DrugLookupPanel from '#app/DrugLookup/DrugLookupPanel';

function DrugLookupScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('drugLookup.title')}
        showBack
        onBack={() => router.back()}
      />
      <DrugLookupPanel
        onOpenInteractionChecker={() =>
          router.push('/tools/interaction-checker')
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default DrugLookupScreen;
