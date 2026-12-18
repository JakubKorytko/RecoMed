import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import LikeButton from '@components/LikeButton';
import styles from './styles';
import type { CaseEngagementBarProps } from './types';

function CaseEngagementBar({
  likes,
  views,
  commentsCount,
  isLiked,
  onLike,
}: CaseEngagementBarProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[styles.bar, { backgroundColor: colors.background.secondary }]}
    >
      <LikeButton
        liked={isLiked}
        count={likes}
        onPress={onLike}
        iconSize={22}
        idleIconColor={colors.text.secondary}
        idleTextColor={colors.text.secondary}
        style={styles.button}
        textStyle={styles.text}
      />
      <View style={styles.button}>
        <Ionicons name="eye-outline" size={22} color={colors.text.secondary} />
        <Text style={[styles.text, { color: colors.text.secondary }]}>
          {views}
        </Text>
      </View>
      <View style={styles.button}>
        <Ionicons
          name="chatbubble-outline"
          size={22}
          color={colors.text.secondary}
        />
        <Text style={[styles.text, { color: colors.text.secondary }]}>
          {commentsCount}
        </Text>
      </View>
    </View>
  );
}

export default CaseEngagementBar;
