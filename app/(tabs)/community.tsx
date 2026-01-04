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
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import DiscussionCard from "@components/DiscussionCard";
import EmptyState from "@components/EmptyState";
import Header from "@components/Header";
import LoadingSpinner from "@components/LoadingSpinner";
import PhysicianCard from "@components/PhysicianCard";
import SearchBar from "@components/SearchBar";
import TabBar from "@components/TabBar";
import { useAPI } from "@api";
import type { User } from "@src/types/user";
import type { Discussion } from "@src/types/discussion";

const CATEGORY_TABS = [
  { key: "all", label: "All" },
  { key: "drug_interaction", label: "Drug Interactions" },
  { key: "diagnosis", label: "Diagnosis" },
  { key: "treatment", label: "Treatment" },
  { key: "side_effects", label: "Side Effects" },
  { key: "general", label: "General" },
];

type SortOption = "latest" | "popular" | "mostReplies";

const getFilteredDiscussions = ({
  discussions,
  activeTab,
  searchQuery,
  sortBy,
}: {
  discussions: Discussion[];
  activeTab: string;
  searchQuery: string;
  sortBy: SortOption;
}) =>
  discussions
    .filter((d) => {
      if (activeTab !== "all" && d.category !== activeTab) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          d.title.toLowerCase().includes(query) ||
          d.content.toLowerCase().includes(query) ||
          d.tags.some((tag) => tag.toLowerCase().includes(query))
        );
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "latest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "popular":
          return b.likes - a.likes;
        case "mostReplies":
          return b.replies.length - a.replies.length;
        default:
          return 0;
      }
    });

function CommunityScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState("all");
  const [discussions, refetchDiscussions] = useAPI(
    "discussions$getAllDiscussions",
  );
  const [physicians, refetchPhysicians] = useAPI("user$getAllPhysicians");
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("latest");

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchDiscussions();
    await refetchPhysicians();
    setRefreshing(false);
  };

  const handleDiscussionPress = (discussion: Discussion) => {
    router.push(`/discussion/${discussion.id}`);
  };

  const handlePhysicianPress = (physician: User) => {
    router.push(`/physician/${physician.id}`);
  };

  if (!discussions || !physicians) {
    return <LoadingSpinner fullScreen message="Loading community..." />;
  }

  const filteredDiscussions = getFilteredDiscussions({
    discussions,
    activeTab,
    searchQuery,
    sortBy,
  });

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="Community"
        subtitle="Connect with colleagues"
        rightAction={{
          icon: "add-circle-outline",
          onPress: () => router.push("/new-discussion"),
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
            placeholder="Search discussions..."
          />
        </View>

        {/* Active Physicians */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Active Physicians
            </Text>
            <TouchableOpacity onPress={() => router.push("/all-physicians")}>
              <Text style={[styles.seeAllText, { color: colors.primary[500] }]}>
                See All
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.physiciansScroll}
          >
            {physicians
              .filter((p) => p.isOnline)
              .slice(0, 6)
              .map((physician) => (
                <PhysicianCard
                  key={physician.id}
                  physician={physician}
                  variant="compact"
                  onPress={() => handlePhysicianPress(physician)}
                />
              ))}
          </ScrollView>
        </View>

        {/* Category Tabs */}
        <TabBar
          tabs={CATEGORY_TABS.map((tab) => ({
            ...tab,
            count:
              tab.key === "all"
                ? discussions.length
                : discussions.filter((d) => d.category === tab.key).length,
          }))}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Discussions */}
        <View style={styles.discussionsSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              {activeTab === "all"
                ? "All Discussions"
                : CATEGORY_TABS.find((t) => t.key === activeTab)?.label}
            </Text>
            <TouchableOpacity
              style={styles.sortButton}
              onPress={() => {
                const options: SortOption[] = [
                  "latest",
                  "popular",
                  "mostReplies",
                ];
                const currentIndex = options.indexOf(sortBy);
                const nextIndex = (currentIndex + 1) % options.length;
                setSortBy(options[nextIndex]);
              }}
            >
              <Ionicons
                name="funnel-outline"
                size={16}
                color={colors.primary[400]}
              />
              <Text
                style={[styles.sortTextActive, { color: colors.primary[400] }]}
              >
                {sortBy === "latest"
                  ? "Latest"
                  : sortBy === "popular"
                    ? "Popular"
                    : "Most Replies"}
              </Text>
              <Ionicons
                name="chevron-down"
                size={14}
                color={colors.primary[400]}
              />
            </TouchableOpacity>
          </View>

          {filteredDiscussions.length === 0 ? (
            <EmptyState
              icon="chatbubbles-outline"
              title="No discussions found"
              description="Be the first to start a discussion in this category"
              actionLabel="Start Discussion"
              onAction={() => router.push("/new-discussion")}
            />
          ) : (
            filteredDiscussions.map((discussion) => (
              <DiscussionCard
                key={discussion.id}
                discussion={discussion}
                onPress={() => handleDiscussionPress(discussion)}
              />
            ))
          )}
        </View>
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
        onPress={() => router.push("/new-discussion")}
      >
        <Ionicons name="add" size={28} color={colors.text.primary} />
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
  section: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
  },
  seeAllText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
  physiciansScroll: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  discussionsSection: {
    paddingHorizontal: Sizes.spacing.lg,
    marginTop: Sizes.spacing.md,
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
  },
  sortText: {
    ...Typography.label.md,
    color: Colors.text.secondary,
  },
  sortTextActive: {
    ...Typography.label.md,
    color: Colors.primary[400],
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

export default CommunityScreen;
