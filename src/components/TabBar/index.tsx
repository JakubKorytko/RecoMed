import React from 'react';
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { TabBarProps } from './types';

const TabBar = ({
  tabs,
  activeTab,
  onTabChange,
  wrapOnWide,
  centerOnWide,
}: TabBarProps) => {
  const { colors } = useTheme();

  if (wrapOnWide) {
    return (
      <View
        style={[
          styles.wrapContainer,
          centerOnWide ? styles.wrapContainerCenter : null,
        ]}
      >
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.tab,
                {
                  backgroundColor: isActive
                    ? colors.primary[500]
                    : colors.background.secondary,
                  borderColor: isActive
                    ? colors.primary[500]
                    : colors.border.default,
                },
              ]}
              onPress={() => onTabChange(tab.key)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.label,
                  { color: isActive ? '#FFFFFF' : colors.text.secondary },
                ]}
              >
                {tab.label}
              </Text>
              {tab.count !== undefined && (
                <View
                  style={[
                    styles.countBadge,
                    {
                      backgroundColor: isActive
                        ? 'rgba(255, 255, 255, 0.2)'
                        : colors.background.tertiary,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.countText,
                      { color: isActive ? '#FFFFFF' : colors.text.secondary },
                    ]}
                  >
                    {tab.count}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              {
                backgroundColor: isActive
                  ? colors.primary[500]
                  : colors.background.secondary,
                borderColor: isActive
                  ? colors.primary[500]
                  : colors.border.default,
              },
            ]}
            onPress={() => onTabChange(tab.key)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.label,
                { color: isActive ? '#FFFFFF' : colors.text.secondary },
              ]}
            >
              {tab.label}
            </Text>
            {tab.count !== undefined && (
              <View
                style={[
                  styles.countBadge,
                  {
                    backgroundColor: isActive
                      ? 'rgba(255, 255, 255, 0.2)'
                      : colors.background.tertiary,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    { color: isActive ? '#FFFFFF' : colors.text.secondary },
                  ]}
                >
                  {tab.count}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default TabBar;
