import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { APIStatus } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import { useDevSettings } from '@src/context/DevSettings';
import styles from './styles';
import type { ApiStatusViewProps } from './types';

const ApiStatusView = ({
  status: originalStatus,
  children,
  placeholderItemStyle,
  placeholderContainerStyle,
  placeholderListStyle,
  placeholderCount = 1,
  placeholderGap,
  placeholderBarColor,
  placeholderSpecificStyles,
  viewStyle,
}: ApiStatusViewProps) => {
  const { colors } = useTheme();
  const { forcedLoadingState, forcedOffline } = useDevSettings();
  let status = originalStatus;

  if (forcedOffline) {
    status = APIStatus.offline;
  } else if (forcedLoadingState) {
    status = APIStatus.loading;
  }

  const isLoading = status === APIStatus.loading;
  const count = Math.max(1, placeholderCount);

  const showChildren = status === APIStatus.success;
  const showNull = status === APIStatus.idle;
  const showPlaceholder = !showChildren && !showNull;

  return (
    <>
      {showChildren && (
        <Animated.View entering={FadeIn.duration(500)} style={viewStyle}>
          {children}
        </Animated.View>
      )}
      {showNull && null}
      {showPlaceholder && (
        <View style={[styles.container, placeholderContainerStyle]}>
          <View
            style={[
              styles.placeholders,
              placeholderGap ? { gap: placeholderGap } : null,
              placeholderListStyle,
            ]}
          >
            {Array.from({ length: count }).map((_, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.placeholderItem,
                  {
                    backgroundColor: colors.background.secondary,
                    borderColor: colors.border.default,
                  },
                  placeholderItemStyle,
                  placeholderSpecificStyles?.[index],
                ]}
                entering={FadeIn.duration(1000)}
                exiting={FadeOut.duration(500)}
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
              </Animated.View>
            ))}
          </View>
        </View>
      )}
    </>
  );
};

export default ApiStatusView;
