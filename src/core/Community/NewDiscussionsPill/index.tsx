import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { NewDiscussionsPillProps } from './types';

function NewDiscussionsPill({ count, onPress }: NewDiscussionsPillProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  if (count === 0) return null;

  return (
    <View pointerEvents="box-none" style={styles.anchor}>
      <Animated.View
        entering={FadeInDown.duration(260)}
        exiting={FadeOut.duration(160)}
      >
        <TouchableOpacity
          style={[styles.pill, { backgroundColor: colors.primary[500] }]}
          onPress={onPress}
        >
          <Ionicons name="arrow-up" size={14} color="#FFFFFF" />
          <Text style={styles.text}>
            {content('community.newDiscussions', count)}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

export default NewDiscussionsPill;
