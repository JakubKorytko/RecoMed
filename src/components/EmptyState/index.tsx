import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@src/context/ThemeContext";
import Button from "@components/Button";
import styles from "./styles";
import type { EmptyStateProps } from "./types";

const EmptyState = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  style,
}: EmptyStateProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: colors.background.secondary },
        ]}
      >
        <Ionicons name={icon} size={48} color={colors.neutral[500]} />
      </View>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {title}
      </Text>
      <Text style={[styles.description, { color: colors.text.secondary }]}>
        {description}
      </Text>
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          onPress={onAction}
          variant="primary"
          style={styles.button}
        />
      )}
    </View>
  );
};

export default EmptyState;
