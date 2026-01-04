import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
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
import CaseCard from "@components/CaseCard";
import DiscussionCard from "@components/DiscussionCard";
import Header from "@components/Header";
import LoadingSpinner from "@components/LoadingSpinner";
import Avatar from "@components/Avatar";
import { useDataBank } from "@src/context/DataBankContext";
import { useAPI } from "@api";
import type { MedicalCase } from "@src/types/case";
import type { Discussion } from "@src/types/discussion";

function HomeScreen() {
  const router = useRouter();
  const { currentUser } = useDataBank();
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [feed, refetchFeedData] = useAPI("feed$getFeed");
  const [unreadCount, refetchNotifCount] = useAPI(
    "notifications$getUnreadCount",
  );
  const [communityStats, refetchStats] = useAPI("stats$getCommunityStats");

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchFeedData();
    await refetchNotifCount();
    await refetchStats();
    setRefreshing(false);
  };

  const handleCasePress = (caseData: MedicalCase) => {
    router.push(`/case/${caseData.id}`);
  };

  const handleDiscussionPress = (discussion: Discussion) => {
    router.push(`/discussion/${discussion.id}`);
  };

  if (!communityStats || !feed || !unreadCount || !currentUser) {
    return <LoadingSpinner fullScreen message="Loading your feed..." />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="RecoMed"
        subtitle="Clinician Collaboration"
        rightActions={[
          {
            icon: "notifications-outline",
            onPress: () => router.push("/notifications"),
            badge: unreadCount,
          },
          {
            icon: "search-outline",
            onPress: () => router.push("/drug-lookup"),
          },
        ]}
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
            colors={[colors.primary[500]]}
          />
        }
      >
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <LinearGradient
            colors={["#0F766E", "#0D9488", "#14B8A6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.welcomeGradient}
          >
            <View style={styles.welcomeContent}>
              <View style={styles.welcomeLeft}>
                <Text style={styles.welcomeText}>Welcome back,</Text>
                <Text style={styles.welcomeName}>
                  {currentUser.name.split(" ")[1]}
                </Text>
                <Text style={styles.welcomeSubtext}>
                  {communityStats.activeToday} physicians active today
                </Text>
              </View>
              <Avatar
                name={currentUser.name}
                uri={currentUser.avatar}
                size="xl"
                isOnline
                showStatus
              />
            </View>
          </LinearGradient>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View
            style={[
              styles.statCard,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            <Ionicons
              name="folder-open"
              size={24}
              color={colors.primary[400]}
            />
            <Text style={[styles.statNumber, { color: colors.text.primary }]}>
              {communityStats.totalCases.toLocaleString()}
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Cases
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            <Ionicons
              name="chatbubbles"
              size={24}
              color={colors.secondary[400]}
            />
            <Text style={[styles.statNumber, { color: colors.text.primary }]}>
              {communityStats.totalDiscussions.toLocaleString()}
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Discussions
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            <Ionicons name="people" size={24} color={colors.success} />
            <Text style={[styles.statNumber, { color: colors.text.primary }]}>
              {communityStats.totalPhysicians.toLocaleString()}
            </Text>
            <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
              Physicians
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => router.push("/new-case")}
          >
            <View
              style={[
                styles.quickActionIcon,
                { backgroundColor: colors.primary[500] + "20" },
              ]}
            >
              <Ionicons name="add" size={24} color={colors.primary[500]} />
            </View>
            <Text
              style={[styles.quickActionText, { color: colors.text.secondary }]}
            >
              New Case
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => router.push("/new-discussion")}
          >
            <View
              style={[
                styles.quickActionIcon,
                { backgroundColor: colors.secondary[500] + "20" },
              ]}
            >
              <Ionicons
                name="create-outline"
                size={24}
                color={colors.secondary[500]}
              />
            </View>
            <Text
              style={[styles.quickActionText, { color: colors.text.secondary }]}
            >
              Start Discussion
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => router.push("/drug-lookup")}
          >
            <View
              style={[
                styles.quickActionIcon,
                { backgroundColor: colors.info + "20" },
              ]}
            >
              <Ionicons name="medkit-outline" size={24} color={colors.info} />
            </View>
            <Text
              style={[styles.quickActionText, { color: colors.text.secondary }]}
            >
              Drug Lookup
            </Text>
          </TouchableOpacity>
        </View>

        {/* Feed Section */}
        <View style={styles.feedSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Activity Feed
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAllText, { color: colors.primary[500] }]}>
                See All
              </Text>
            </TouchableOpacity>
          </View>

          {feed.map((item) => {
            if (item.type === "case") {
              return (
                <CaseCard
                  key={item.id}
                  caseData={item.data as MedicalCase}
                  onPress={() => handleCasePress(item.data as MedicalCase)}
                />
              );
            } else if (item.type === "discussion") {
              return (
                <DiscussionCard
                  key={item.id}
                  discussion={item.data as Discussion}
                  onPress={() => handleDiscussionPress(item.data as Discussion)}
                />
              );
            }
            return null;
          })}
        </View>
      </ScrollView>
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
    paddingBottom: Sizes.spacing.xxl,
  },
  welcomeBanner: {
    marginHorizontal: Sizes.spacing.lg,
    marginTop: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.xl,
    overflow: "hidden",
  },
  welcomeGradient: {
    padding: Sizes.spacing.xl,
    borderRadius: Sizes.borderRadius.xl,
  },
  welcomeContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcomeLeft: {
    flex: 1,
  },
  welcomeText: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
  },
  welcomeName: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.xs,
  },
  welcomeSubtext: {
    ...Typography.body.sm,
    color: Colors.primary[400],
    marginTop: Sizes.spacing.sm,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
    marginBottom: Sizes.spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  statNumber: {
    ...Typography.headline.sm,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.sm,
  },
  statLabel: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  quickActions: {
    flexDirection: "row",
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.md,
    marginBottom: Sizes.spacing.xl,
  },
  quickActionButton: {
    flex: 1,
    alignItems: "center",
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: Sizes.borderRadius.lg,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.spacing.sm,
  },
  quickActionText: {
    ...Typography.label.sm,
    color: Colors.text.secondary,
    textAlign: "center",
  },
  feedSection: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.headline.sm,
    color: Colors.text.primary,
  },
  seeAllText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
});

export default HomeScreen;
