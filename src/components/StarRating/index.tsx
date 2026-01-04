import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import { useTheme } from "@src/context/ThemeContext";
import styles from "./styles";
import type { StarRatingProps } from "./types";

const StarRating = ({
  rating,
  maxRating = 5,
  size = 14,
  showText = false,
  reviewCount,
}: StarRatingProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>
        {Array.from({ length: maxRating }, (_, i) => i + 1).map((star) => (
          <Ionicons
            key={star}
            name={
              star <= rating
                ? "star"
                : star - 0.5 <= rating
                  ? "star-half"
                  : "star-outline"
            }
            size={size}
            color={colors.warning}
          />
        ))}
      </View>
      {showText && (
        <Text style={[styles.ratingText, { color: colors.text.secondary }]}>
          {rating.toFixed(1)}
          {reviewCount !== undefined && ` (${reviewCount} reviews)`}
        </Text>
      )}
    </View>
  );
};

export default StarRating;
