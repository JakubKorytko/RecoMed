import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useContent } from '@src/context/ContentContext';
import { useDevSettings } from '@src/context/DevSettings';
import { useTheme } from '@src/context/ThemeContext';
import useDevSettingsModal from '#app/Development/DevSettings/useDevSettingsModal';
import META_SEPARATOR from '@src/constants/separators';
import styles from './styles';

function DevSettingsBanner() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    forcedOffline,
    forcedLoadingState,
    devFlagsActive,
    resetForcedFlags,
  } = useDevSettings();
  const openDevSettings = useDevSettingsModal();
  const [collapsed, setCollapsed] = useState(false);

  if (!devFlagsActive) {
    return null;
  }

  const activeLabels = [
    forcedOffline ? content('development.enforceOffline') : null,
    forcedLoadingState ? content('development.enforceLoadingState') : null,
  ].filter((label): label is string => label !== null);

  return (
    <View
      pointerEvents="box-none"
      style={[styles.host, { top: insets.top + 4 }]}
    >
      <View
        style={[
          styles.banner,
          collapsed && styles.bannerCollapsed,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.warning,
          },
        ]}
      >
        <View
          style={[styles.headerRow, collapsed && styles.headerRowCollapsed]}
        >
          <View style={styles.copy}>
            <Text style={[styles.title, { color: colors.text.primary }]}>
              {content('development.devModeActive')}
            </Text>
            {!collapsed ? (
              <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
                {activeLabels.join(META_SEPARATOR)}
              </Text>
            ) : null}
          </View>
          <Pressable
            onPress={() => setCollapsed((value) => !value)}
            accessibilityRole="button"
            accessibilityLabel={content(
              collapsed
                ? 'development.devBannerExpand'
                : 'development.devBannerCollapse',
            )}
            style={({ pressed }) => [
              styles.collapseButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Ionicons
              name={collapsed ? 'chevron-down' : 'chevron-up'}
              size={20}
              color={colors.text.secondary}
            />
          </Pressable>
        </View>
        {!collapsed ? (
          <View style={styles.actions}>
            <Pressable
              onPress={openDevSettings}
              style={({ pressed }) => [
                styles.actionButton,
                {
                  backgroundColor: colors.primary[500],
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={styles.actionText}>
                {content('development.devOpenSettings')}
              </Text>
            </Pressable>
            <Pressable
              onPress={resetForcedFlags}
              style={({ pressed }) => [
                styles.actionButton,
                styles.resetButton,
                {
                  borderColor: colors.border.default,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[styles.resetText, { color: colors.text.primary }]}>
                {content('development.devReset')}
              </Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export default DevSettingsBanner;
