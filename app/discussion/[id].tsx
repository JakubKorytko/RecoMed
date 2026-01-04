import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@src/context/ThemeContext";
import LoadingSpinner from "@components/LoadingSpinner";
import Header from "@components/Header";
import Avatar from "@components/Avatar";
import Card from "@components/Card";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { callAPI, useAPI } from "@api";
import { formatDateAndTime } from "@src/utils/formatters";

function DiscussionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [discussion, _, isLoadingDiscussion] = useAPI(
    "discussions$getDiscussionById",
    null,
    id,
  );
  const [newReply, setNewReply] = useState("");
  const [isLiked, setIsLiked] = useState(false);

  const categoryColors: Record<
    string,
    { bg: string; text: string; label: string }
  > = {
    drug_interaction: {
      bg: colors.specializations.cardiology + "20",
      text: colors.specializations.cardiology,
      label: "Drug Interaction",
    },
    diagnosis: {
      bg: colors.specializations.neurology + "20",
      text: colors.specializations.neurology,
      label: "Diagnosis",
    },
    treatment: {
      bg: colors.specializations.oncology + "20",
      text: colors.specializations.oncology,
      label: "Treatment",
    },
    side_effects: {
      bg: colors.specializations.emergency + "20",
      text: colors.specializations.emergency,
      label: "Side Effects",
    },
    general: {
      bg: colors.primary[500] + "20",
      text: colors.primary[500],
      label: "General",
    },
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleReply = async () => {
    if (!newReply.trim()) return;
    await callAPI("discussions$addReply", id, newReply);
    setNewReply("");
  };

  if (isLoadingDiscussion) {
    return <LoadingSpinner fullScreen message="Loading discussion..." />;
  }

  if (!discussion) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title="Discussion Not Found"
          showBack
          onBack={() => router.back()}
        />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            Discussion not found
          </Text>
        </View>
      </View>
    );
  }

  const categoryStyle =
    categoryColors[discussion.category] || categoryColors.general;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Header
        title="Discussion"
        showBack
        onBack={() => router.back()}
        rightActions={[
          { icon: "bookmark-outline", onPress: () => {} },
          { icon: "share-outline", onPress: () => {} },
        ]}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Category & Status */}
        <View style={styles.topRow}>
          <View
            style={[styles.categoryTag, { backgroundColor: categoryStyle.bg }]}
          >
            <Text style={[styles.categoryText, { color: categoryStyle.text }]}>
              {categoryStyle.label}
            </Text>
          </View>
          {discussion.isPinned && (
            <View
              style={[
                styles.pinnedBadge,
                { backgroundColor: colors.warning + "15" },
              ]}
            >
              <Ionicons name="pin" size={14} color={colors.warning} />
              <Text style={[styles.pinnedText, { color: colors.warning }]}>
                Pinned
              </Text>
            </View>
          )}
        </View>

        {/* Title */}
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {discussion.title}
        </Text>

        {/* Author */}
        <TouchableOpacity
          style={[
            styles.authorCard,
            { backgroundColor: colors.background.secondary },
          ]}
          onPress={() => router.push(`/physician/${discussion.author.id}`)}
        >
          <Avatar
            name={discussion.author.name}
            uri={discussion.author.avatar}
            size="lg"
            isOnline={discussion.author.isOnline}
            showStatus
          />
          <View style={styles.authorInfo}>
            <Text style={[styles.authorName, { color: colors.text.primary }]}>
              {discussion.author.name}
            </Text>
            <Text style={[styles.authorRole, { color: colors.text.secondary }]}>
              {discussion.author.specialization.charAt(0).toUpperCase() +
                discussion.author.specialization.slice(1)}{" "}
              • {discussion.author.hospital}
            </Text>
            <Text style={[styles.postedDate, { color: colors.text.tertiary }]}>
              Started {formatDateAndTime(discussion.createdAt, "date")}
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.neutral[500]}
          />
        </TouchableOpacity>

        {/* Content */}
        <Card style={styles.contentCard}>
          <Text style={[styles.contentText, { color: colors.text.secondary }]}>
            {discussion.content}
          </Text>
        </Card>

        {/* Tags */}
        <View style={styles.tagsContainer}>
          {discussion.tags.map((tag, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.tag,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              <Text style={[styles.tagText, { color: colors.primary[500] }]}>
                #{tag}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Engagement */}
        <View
          style={[
            styles.engagementBar,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.engagementButton,
              isLiked && styles.engagementButtonActive,
            ]}
            onPress={handleLike}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={22}
              color={isLiked ? colors.error : colors.text.secondary}
            />
            <Text
              style={[
                styles.engagementText,
                { color: colors.text.secondary },
                isLiked && { color: colors.error },
              ]}
            >
              {discussion.likes + (isLiked ? 1 : 0)}
            </Text>
          </TouchableOpacity>
          <View style={styles.engagementButton}>
            <Ionicons
              name="eye-outline"
              size={22}
              color={colors.text.secondary}
            />
            <Text
              style={[styles.engagementText, { color: colors.text.secondary }]}
            >
              {discussion.views}
            </Text>
          </View>
          <View style={styles.engagementButton}>
            <Ionicons
              name="chatbubble-outline"
              size={22}
              color={colors.text.secondary}
            />
            <Text
              style={[styles.engagementText, { color: colors.text.secondary }]}
            >
              {discussion.replies.length}
            </Text>
          </View>
        </View>

        {/* Participants */}
        {discussion.participants.length > 0 && (
          <View style={styles.participantsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Participating ({discussion.participants.length})
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.participantsScroll}
            >
              {discussion.participants.map((participant) => (
                <TouchableOpacity
                  key={participant.id}
                  style={styles.participantItem}
                  onPress={() => router.push(`/physician/${participant.id}`)}
                >
                  <Avatar
                    name={participant.name}
                    uri={participant.avatar}
                    size="md"
                    isOnline={participant.isOnline}
                    showStatus
                  />
                  <Text
                    style={[
                      styles.participantName,
                      { color: colors.text.secondary },
                    ]}
                    numberOfLines={1}
                  >
                    {participant.name.split(" ")[1]}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Replies */}
        <View style={styles.repliesSection}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Replies ({discussion.replies.length})
          </Text>
          {discussion.replies.map((reply) => (
            <Card key={reply.id} style={styles.replyCard}>
              <View style={styles.replyHeader}>
                <TouchableOpacity
                  style={styles.replyAuthor}
                  onPress={() => router.push(`/physician/${reply.author.id}`)}
                >
                  <Avatar
                    name={reply.author.name}
                    uri={reply.author.avatar}
                    size="sm"
                  />
                  <View style={styles.replyAuthorInfo}>
                    <View style={styles.replyAuthorRow}>
                      <Text
                        style={[
                          styles.replyAuthorName,
                          { color: colors.text.primary },
                        ]}
                      >
                        {reply.author.name}
                      </Text>
                      {reply.isEdited && (
                        <Text
                          style={[
                            styles.editedText,
                            { color: colors.text.tertiary },
                          ]}
                        >
                          (edited)
                        </Text>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.replyTime,
                        { color: colors.text.tertiary },
                      ]}
                    >
                      {formatDateAndTime(reply.createdAt, "date")}
                    </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.moreButton}>
                  <Ionicons
                    name="ellipsis-horizontal"
                    size={18}
                    color={colors.neutral[400]}
                  />
                </TouchableOpacity>
              </View>
              <Text
                style={[styles.replyContent, { color: colors.text.secondary }]}
              >
                {reply.content}
              </Text>
              <View style={styles.replyActions}>
                <TouchableOpacity style={styles.replyAction}>
                  <Ionicons
                    name="heart-outline"
                    size={16}
                    color={colors.neutral[400]}
                  />
                  <Text
                    style={[
                      styles.replyActionText,
                      { color: colors.text.tertiary },
                    ]}
                  >
                    {reply.likes}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.replyAction}>
                  <Ionicons
                    name="chatbubble-outline"
                    size={16}
                    color={colors.neutral[400]}
                  />
                  <Text
                    style={[
                      styles.replyActionText,
                      { color: colors.text.tertiary },
                    ]}
                  >
                    Reply
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.replyAction}>
                  <Ionicons
                    name="flag-outline"
                    size={16}
                    color={colors.neutral[400]}
                  />
                  <Text
                    style={[
                      styles.replyActionText,
                      { color: colors.text.tertiary },
                    ]}
                  >
                    Report
                  </Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>

      {/* Reply Input */}
      <View
        style={[
          styles.replyInputContainer,
          {
            paddingBottom: insets.bottom + Sizes.spacing.sm,
            backgroundColor: colors.background.secondary,
            borderTopColor: colors.border.default,
          },
        ]}
      >
        <TextInput
          style={[
            styles.replyInput,
            {
              color: colors.text.primary,
              backgroundColor: colors.background.tertiary,
            },
          ]}
          placeholder="Add a reply..."
          placeholderTextColor={colors.text.tertiary}
          value={newReply}
          onChangeText={setNewReply}
          multiline
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: colors.primary[500] },
            !newReply.trim() && { backgroundColor: colors.background.tertiary },
          ]}
          onPress={() => {
            void handleReply();
          }}
          disabled={!newReply.trim()}
        >
          <Ionicons
            name="send"
            size={20}
            color={newReply.trim() ? "#FFFFFF" : colors.neutral[500]}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    padding: Sizes.spacing.lg,
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    ...Typography.title.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.md,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  categoryTag: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.sm,
  },
  categoryText: {
    ...Typography.label.md,
    fontWeight: "600",
  },
  pinnedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.warning + "15",
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  pinnedText: {
    ...Typography.label.sm,
    color: Colors.warning,
  },
  title: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.lg,
  },
  authorCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.background.secondary,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.lg,
  },
  authorInfo: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  authorName: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  authorRole: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  postedDate: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 4,
  },
  contentCard: {
    marginBottom: Sizes.spacing.md,
  },
  contentText: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
    lineHeight: 26,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.lg,
  },
  tag: {
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  tagText: {
    ...Typography.label.md,
    color: Colors.primary[400],
  },
  engagementBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: Colors.background.secondary,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.lg,
  },
  engagementButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
  },
  engagementButtonActive: {},
  engagementText: {
    ...Typography.label.md,
    color: Colors.text.secondary,
  },
  participantsSection: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
  participantsScroll: {
    gap: Sizes.spacing.md,
  },
  participantItem: {
    alignItems: "center",
    width: 64,
  },
  participantName: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.xs,
    textAlign: "center",
  },
  repliesSection: {
    marginTop: Sizes.spacing.md,
  },
  replyCard: {
    marginBottom: Sizes.spacing.sm,
  },
  replyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Sizes.spacing.sm,
  },
  replyAuthor: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  replyAuthorInfo: {
    marginLeft: Sizes.spacing.sm,
    flex: 1,
  },
  replyAuthorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
  },
  replyAuthorName: {
    ...Typography.label.md,
    color: Colors.text.primary,
  },
  editedText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    fontStyle: "italic",
  },
  replyTime: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  moreButton: {
    padding: Sizes.spacing.xs,
  },
  replyContent: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.sm,
    lineHeight: 22,
  },
  replyActions: {
    flexDirection: "row",
    gap: Sizes.spacing.lg,
  },
  replyAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
  },
  replyActionText: {
    ...Typography.label.sm,
    color: Colors.text.tertiary,
  },
  replyInputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: Sizes.spacing.md,
    backgroundColor: Colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.default,
  },
  replyInput: {
    flex: 1,
    ...Typography.body.md,
    color: Colors.text.primary,
    backgroundColor: Colors.background.tertiary,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    maxHeight: 100,
    marginRight: Sizes.spacing.sm,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
  },
});

export default DiscussionDetailScreen;
