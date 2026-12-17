import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { APIStatus, DataPreserve } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import { useDevSettings } from '@src/context/DevSettings';
import Button from '@components/Button';
import { useContent } from '@src/context/ContentContext';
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
  const { forcedLoadingState, forcedOffline } = useDevSettings();
  let status = originalStatus;

  if (forcedOffline) {
    status = APIStatus.offline;
  } else if (forcedLoadingState) {
    status = APIStatus.loading;
  }

  const getOverlayState = () => {
    if (status === APIStatus.offline) {
      return {
        icon: 'cloud-offline-outline' as const,
        title: content('common.offlineTitle'),
        message: content('common.offlineMessage'),
      };
    }

    if (status === APIStatus.blocked) {
      return {
        icon: 'eye-off-outline' as const,
        title: content('common.blockedContentTitle'),
        message: content('common.blockedContentMessage'),
      };
    }

    if (status === APIStatus.accountBanned) {
      return {
        icon: 'ban-outline' as const,
        title: content('common.bannedProfileTitle'),
        message: content('common.bannedProfileMessage'),
      };
    }

    if (status === APIStatus.caseDeleted) {
      return {
        icon: 'trash-outline' as const,
        title: content('common.deletedCaseTitle'),
        message: content('common.deletedCaseMessage'),
      };
    }

    if (status === APIStatus.discussionDeleted) {
      return {
        icon: 'trash-outline' as const,
        title: content('common.deletedDiscussionTitle'),
        message: content('common.deletedDiscussionMessage'),
      };
    }

    if (status === APIStatus.failed || status === APIStatus.fatal) {
      return {
        icon: 'alert-circle-outline' as const,
        title: content('common.requestFailedTitle'),
        message: content('common.requestFailedMessage'),
      };
    }

    return null;
  };

  const isLoading = status === APIStatus.loading;
  const count = Math.max(1, placeholderCount);
  const overlayState = getOverlayState();
  const showChildren = status === APIStatus.success;
  const showNull = status === APIStatus.idle;
  const showPlaceholder = !showChildren && !showNull && overlayState === null;
  const canRetry =
    onRetry !== undefined &&
    (status === APIStatus.offline ||
      status === APIStatus.failed ||
      status === APIStatus.fatal);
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
        <View style={[styles.container, placeholderContainerStyle]}>
          <View
            style={[
              styles.messageCard,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            <Ionicons
              name={overlayState.icon}
              size={32}
              color={colors.text.tertiary}
            />
            <Text style={[styles.statusTitle, { color: colors.text.primary }]}>
              {overlayState.title}
            </Text>
            <Text
              style={[styles.statusMessage, { color: colors.text.secondary }]}
            >
              {overlayState.message}
            </Text>
            {canRetry ? (
              <Button
                title={content('common.retry')}
                onPress={() => {
                  onRetry();
                }}
                variant="outline"
                style={styles.retryButton}
              />
            ) : null}
          </View>
        </View>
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
