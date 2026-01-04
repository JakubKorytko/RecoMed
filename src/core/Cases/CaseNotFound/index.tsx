import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useRouter } from "expo-router";
import Header from "@components/Header";
import { useTheme } from "@src/context/ThemeContext";
import styles from "./styles";

function CaseNotFound() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title="Case Not Found" showBack onBack={() => router.back()} />
      <View style={styles.errorContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={64}
          color={colors.neutral[500]}
        />
        <Text style={[styles.errorText, { color: colors.text.secondary }]}>
          Case not found
        </Text>
      </View>
    </View>
  );
}

export default CaseNotFound;
