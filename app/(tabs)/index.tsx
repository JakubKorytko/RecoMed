import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Header from '@components/Header';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useContent } from '@src/context/ContentContext';
import HomeWide from '#app/Home/Wide';
import HomeCompact from '#app/Home/Compact';
import useHomeData from '#app/Home/useHomeData';

function HomeScreen() {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const homeData = useHomeData();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('home.title')}
        subtitle={content('home.subtitle')}
      />
      {isWide ? <HomeWide {...homeData} /> : <HomeCompact {...homeData} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
});

export default HomeScreen;
