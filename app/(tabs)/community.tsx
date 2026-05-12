import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Header from '@components/Header';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useContent } from '@src/context/ContentContext';
import CommunityWide from '#app/Community/Wide';
import CommunityCompact from '#app/Community/Compact';
import useCommunityScreen from '#app/Community/useCommunityScreen';

function CommunityScreen() {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const communityData = useCommunityScreen();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('community.title')}
        subtitle={content('community.subtitle')}
      />
      {isWide ? (
        <CommunityWide {...communityData} />
      ) : (
        <CommunityCompact {...communityData} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
});

export default CommunityScreen;
