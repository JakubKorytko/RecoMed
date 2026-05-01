import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import { APIStatus } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ApiStatusViewProps } from './types';

const ApiStatusView = ({
  status,
  children,
  placeholderItemStyle,
  placeholderContainerStyle,
  placeholderListStyle,
  placeholderCount = 1,
  placeholderGap,
  placeholderBarColor,
}: ApiStatusViewProps) => {
  const { colors } = useTheme();

  if (status === APIStatus.success) return <>{children}</>;
  if (status === APIStatus.idle) return null;

  const isLoading = status === APIStatus.loading;
  const count = Math.max(1, placeholderCount);

  return (
    <View style={[styles.container, placeholderContainerStyle]}>
      <View
        style={[
          styles.placeholders,
          placeholderGap ? { gap: placeholderGap } : null,
          placeholderListStyle,
        ]}
      >
        {Array.from({ length: count }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.placeholderItem,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
              placeholderItemStyle,
            ]}
          >
            {isLoading ? (
              <View style={styles.bars}>
                <View
                  style={[
                    styles.bar,
                    styles.bar1,
                    {
                      backgroundColor:
                        placeholderBarColor ?? colors.background.tertiary,
                    },
                  ]}
                />
                <View
                  style={[
                    styles.bar,
                    styles.bar2,
                    {
                      backgroundColor:
                        placeholderBarColor ?? colors.background.tertiary,
                    },
                  ]}
                />
                <View
                  style={[
                    styles.bar,
                    styles.bar3,
                    {
                      backgroundColor:
                        placeholderBarColor ?? colors.background.tertiary,
                    },
                  ]}
                />
              </View>
            ) : (
              <View style={styles.failedWrap}>
                <Ionicons
                  name="cloud-offline-outline"
                  size={30}
                  color={colors.text.tertiary}
                />
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default ApiStatusView;
