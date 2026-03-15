import React from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import styles from './styles';

function PhysiciansAllLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { colors } = useTheme();
  const { labels, refreshing, onRefresh } = usePhysiciansAll();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={labels.title}
        subtitle={labels.registered}
        showBack
        onBack={() => router.back()}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              void onRefresh();
            }}
            tintColor={colors.primary[500]}
          />
        }
      >
        {children}
      </ScrollView>
    </View>
  );
}

export default PhysiciansAllLayout;
