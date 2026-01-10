import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { StarRatingProps } from './types';

const StarRating = ({
  rating,
  maxRating = 5,
  size = 14,
  showText = false,
  reviewCount,
}: StarRatingProps) => {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>
        {Array.from({ length: maxRating }, (_, i) => i + 1).map((star) => (
          <Ionicons
            key={star}
            name={(() => {
              if (star <= rating) return 'star';
              if (star - 0.5 <= rating) return 'star-half';
              return 'star-outline';
            })()}
            size={size}
            color={colors.warning}
          />
        ))}
      </View>
      {showText && (
        <Text style={[styles.ratingText, { color: colors.text.secondary }]}>
          {rating.toFixed(1)}
          {reviewCount !== undefined &&
            ` (${reviewCount} ${content('common.reviews', reviewCount)})`}
        </Text>
      )}
    </View>
  );
};

export default StarRating;
