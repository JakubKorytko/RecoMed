import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@src/context/ThemeContext";
import Header from "@components/Header";
import LoadingSpinner from "@components/LoadingSpinner";
import SearchBar from "@components/SearchBar";
import TabBar from "@components/TabBar";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import CasesList from "#app/Cases/CasesList";
import values from "@src/values";
import UrgentCases from "#app/Cases/UrgentCases";
import { useAPI } from "@api";
import type { SortFilter } from "#app/Cases/CasesList/types";
import type { MedicalCase } from "@src/types/case";

const tabs = [
  ...Object.entries(values.case.status).map(([key, label]) => ({ key, label })),
  { key: "all", label: "All Cases" },
  { key: "my_cases", label: "My Cases" },
];

function CasesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState("all");
  const [cases, refetchCases] = useAPI("cases$getAllCases");
  const [myCases, refetchMyCases] = useAPI("cases$getMyCases");
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<SortFilter>("latest");

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchCases();
    await refetchMyCases();
    setRefreshing(false);
  };

  const handleCasePress = (caseData: MedicalCase) => {
    router.push(`/case/${caseData.id}`);
  };

  if (!cases || !myCases) {
    return <LoadingSpinner fullScreen message="Loading cases..." />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="Medical Cases"
        subtitle={`${cases.length} cases shared`}
        rightAction={{
          icon: "add-circle-outline",
          onPress: () => router.push("/new-case"),
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              void onRefresh();
            }}
            tintColor={colors.primary[500]}
          />
        }
      >
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search cases, symptoms, tags..."
          />
        </View>

        <UrgentCases onPress={() => setActiveTab("open")} cases={cases} />

        {/* Status Tabs */}
        <TabBar
          tabs={tabs.map((tab) => ({
            ...tab,
            count:
              tab.key === "all"
                ? cases.length
                : tab.key === "my_cases"
                  ? myCases.length
                  : cases.filter((c) => c.status === tab.key).length,
          }))}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Quick Filters */}
        <View style={styles.filtersRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            <TouchableOpacity
              style={[
                styles.filterChip,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
                activeFilter === "latest" && {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => setActiveFilter("latest")}
            >
              <Ionicons
                name="time-outline"
                size={14}
                color={
                  activeFilter === "latest" ? "#FFFFFF" : colors.text.secondary
                }
              />
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text.secondary },
                  activeFilter === "latest" && { color: "#FFFFFF" },
                ]}
              >
                Latest
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.filterChip,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
                activeFilter === "mostLiked" && {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => setActiveFilter("mostLiked")}
            >
              <Ionicons
                name="heart-outline"
                size={14}
                color={
                  activeFilter === "mostLiked"
                    ? "#FFFFFF"
                    : colors.text.secondary
                }
              />
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text.secondary },
                  activeFilter === "mostLiked" && { color: "#FFFFFF" },
                ]}
              >
                Most Liked
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.filterChip,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
                activeFilter === "mostDiscussed" && {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => setActiveFilter("mostDiscussed")}
            >
              <Ionicons
                name="chatbubble-outline"
                size={14}
                color={
                  activeFilter === "mostDiscussed"
                    ? "#FFFFFF"
                    : colors.text.secondary
                }
              />
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text.secondary },
                  activeFilter === "mostDiscussed" && { color: "#FFFFFF" },
                ]}
              >
                Most Discussed
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.filterChip,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
                activeFilter === "withImages" && {
                  backgroundColor: colors.primary[500],
                  borderColor: colors.primary[500],
                },
              ]}
              onPress={() => setActiveFilter("withImages")}
            >
              <Ionicons
                name="images-outline"
                size={14}
                color={
                  activeFilter === "withImages"
                    ? "#FFFFFF"
                    : colors.text.secondary
                }
              />
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text.secondary },
                  activeFilter === "withImages" && { color: "#FFFFFF" },
                ]}
              >
                With Images
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Cases List */}
        <CasesList
          activeTab={activeTab}
          searchQuery={searchQuery}
          activeFilter={activeFilter}
          onSelect={handleCasePress}
          cases={activeTab === "my_cases" ? myCases : cases}
        />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
        ]}
        onPress={() => router.push("/new-case")}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  filtersRow: {
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  filtersScroll: {
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.sm,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.default,
    gap: Sizes.spacing.xs,
  },
  activeFilterChip: {
    backgroundColor: Colors.primary[500],
    borderColor: Colors.primary[500],
  },
  filterText: {
    ...Typography.label.sm,
    color: Colors.text.secondary,
  },
  activeFilterText: {
    color: Colors.text.primary,
  },
  fab: {
    position: "absolute",
    bottom: Sizes.spacing.xl,
    right: Sizes.spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    boxShadow: `0px 4px 8px 0px ${Colors.primary[500]}4D`,
  },
});

export default CasesScreen;
