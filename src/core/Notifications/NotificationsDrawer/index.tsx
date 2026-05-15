import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useGlobalSearchParams } from 'expo-router';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useNotificationsDrawer } from '@src/context/NotificationsDrawerContext';
import NotificationsContent from '#app/Notifications/NotificationsContent';
import styles from './styles';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SLIDE_MS = 280;
const SLIDE_OUT_MS = 240;

function NotificationsDrawer() {
  const { isWide } = useResponsiveLayout();
  const { width, height } = useWindowDimensions();
  const params = useGlobalSearchParams();
  const { colors } = useTheme();
  const { close } = useNotificationsDrawer();
  const panel = params.panel;
  const isOpen = panel === 'notifications';

  const panelWidth = Math.min(520, Math.max(380, Math.round(width * 0.36)));
  const panelWidthSV = useSharedValue(panelWidth);
  const openProgress = useSharedValue(isOpen ? 1 : 0);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [mounted, setMounted] = useState(isOpen);

  useEffect(() => {
    panelWidthSV.value = panelWidth;
  }, [panelWidth, panelWidthSV]);

  useEffect(() => {
    if (!isWide) {
      openProgress.value = 0;
      setMounted(false);
      setPrevIsOpen(false);
      return;
    }

    if (isOpen && !prevIsOpen) {
      setMounted(true);
      openProgress.value = withTiming(1, {
        duration: SLIDE_MS,
        easing: Easing.out(Easing.cubic),
      });
    } else if (!isOpen && prevIsOpen) {
      openProgress.value = withTiming(
        0,
        {
          duration: SLIDE_OUT_MS,
          easing: Easing.in(Easing.cubic),
        },
        (finished) => {
          if (finished) {
            runOnJS(setMounted)(false);
          }
        },
      );
    }

    setPrevIsOpen(isOpen);
  }, [isWide, isOpen, prevIsOpen, openProgress, panelWidthSV]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: openProgress.value,
  }));

  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (1 - openProgress.value) * panelWidthSV.value }],
  }));

  if (!isWide || (!mounted && !isOpen)) {
    return null;
  }

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <AnimatedPressable
        style={[
          styles.backdrop,
          { backgroundColor: 'rgba(0,0,0,0.28)' },
          backdropStyle,
        ]}
        onPress={close}
      />
      <Animated.View
        style={[
          styles.panel,
          {
            width: panelWidth,
            height,
            backgroundColor: colors.background.primary,
            borderLeftColor: colors.border.default,
          },
          panelStyle,
        ]}
      >
        <NotificationsContent embedded onClose={close} />
      </Animated.View>
    </View>
  );
}

export default NotificationsDrawer;
