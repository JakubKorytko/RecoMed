import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTheme } from "@src/context/ThemeContext";
import styles from "./styles";
import type { MedicalCase } from "@src/types/case";

function UrgentCases({
  onPress,
  cases,
}: {
  onPress: () => void;
  cases: MedicalCase[];
}) {
  const { colors } = useTheme();

  const urgentCases = cases.filter((c) => c.isUrgent && c.status === "open");

  if (urgentCases.length === 0) return null;

  {
    /* Urgent Cases Alert */
  }
  return (
    <TouchableOpacity
      style={[
        styles.urgentBanner,
        {
          backgroundColor: colors.error + "15",
          borderColor: colors.error + "30",
        },
      ]}
      onPress={onPress}
    >
      <View
        style={[
          styles.urgentIconContainer,
          { backgroundColor: colors.error + "20" },
        ]}
      >
        <Ionicons name="warning" size={20} color={colors.error} />
      </View>
      <View style={styles.urgentContent}>
        <Text style={[styles.urgentTitle, { color: colors.error }]}>
          {urgentCases.length} Urgent Case
          {urgentCases.length > 1 ? "s" : ""} Require Attention
        </Text>
        <Text style={[styles.urgentSubtitle, { color: colors.text.secondary }]}>
          Tap to view cases marked as urgent
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.error} />
    </TouchableOpacity>
  );
}

export default UrgentCases;
