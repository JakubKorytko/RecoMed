import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

type CaseEngagementBarProps = {
  likes: number;
  views: number;
  commentsCount: number;
  isLiked: boolean;
  onLike: () => void;
};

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
      <TouchableOpacity style={styles.button} onPress={onLike}>
        <Ionicons
          name={isLiked ? 'heart' : 'heart-outline'}
          size={22}
          color={isLiked ? colors.error : colors.text.secondary}
        />
        <Text
          style={[
            styles.text,
            { color: colors.text.secondary },
            isLiked && { color: colors.error },
          ]}
        >
          {likes + (isLiked ? 1 : 0)}
        </Text>
      </TouchableOpacity>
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
