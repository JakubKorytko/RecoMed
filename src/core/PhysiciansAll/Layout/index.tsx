import React from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import styles from './styles';
import type { PhysiciansAllLayoutProps } from './types';

function PhysiciansAllLayout({ sidebar, children }: PhysiciansAllLayoutProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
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
      {isWide ? (
        <View style={styles.wideShell}>
          <View style={styles.wideSidebar}>{sidebar}</View>
          <ScrollView
            style={styles.wideScrollView}
            contentContainerStyle={styles.wideScrollContent}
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
            <View
              style={[
                styles.wideListPanel,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              {children}
            </View>
          </ScrollView>
        </View>
      ) : (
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
          {sidebar}
          {children}
        </ScrollView>
      )}
    </View>
  );
}

export default PhysiciansAllLayout;
