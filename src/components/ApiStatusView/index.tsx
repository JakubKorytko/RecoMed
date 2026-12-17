import React, { useContext, useEffect, useId, useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { APIStatus, DataPreserve } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import { useDevSettings } from '@src/context/DevSettings';
import { GroupContext } from '@components/ApiStatusGroup/store';
import { useContent } from '@src/context/ContentContext';
import StatusMessage from './StatusMessage';
import { getStatusMessage } from './statusInfo';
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
  onRetry,
}: ApiStatusViewProps) => {
  const { colors } = useTheme();
  const { content } = useContent();
  const group = useContext(GroupContext);
  const viewId = useId();
  const { forcedLoadingState, forcedOffline } = useDevSettings();
  let status = originalStatus;

  if (forcedOffline) {
    status = APIStatus.offline;
  } else if (forcedLoadingState) {
    status = APIStatus.loading;
  }

  useEffect(() => {
    group?.report(viewId, status);
    return () => group?.forget(viewId);
  }, [group, viewId, status]);

  const isLoading = status === APIStatus.loading;
  const count = Math.max(1, placeholderCount);
  const overlayState = getStatusMessage(status, content);
  const showChildren = status === APIStatus.success;
  const showNull = status === APIStatus.idle;
  const showPlaceholder = !showChildren && !showNull && overlayState === null;
  const [hasShownLoading, setHasShownLoading] = useState(
    status === APIStatus.loading,
  );
  if (status === APIStatus.loading && !hasShownLoading) {
    setHasShownLoading(true);
  }
  const suppressEnteringAnimation =
    DataPreserve.shouldSuppressEnteringAnimation() ||
    (showChildren && !hasShownLoading);
  const contentEntering = suppressEnteringAnimation
    ? undefined
    : FadeIn.duration(500);

  return (
    <>
      {showChildren && (
        <Animated.View entering={contentEntering} style={viewStyle}>
          {children}
        </Animated.View>
      )}
      {showNull && null}
      {!showChildren && !showNull && overlayState ? (
        <StatusMessage
          status={status}
          onRetry={onRetry}
          containerStyle={placeholderContainerStyle}
        />
      ) : null}
      {showPlaceholder && (
        <View style={[styles.container, placeholderContainerStyle]}>
          <View style={styles.placeholderStack}>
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
                  <View
                    style={[styles.bars, !isLoading ? styles.barsMuted : null]}
                  >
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
                </Animated.View>
              ))}
            </View>
          </View>
        </View>
      )}
    </>
  );
};

export default ApiStatusView;
