import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useModal } from "@src/context/ModalContext";
import { useTheme } from "@src/context/ThemeContext";
import LoadingSpinner from "@components/LoadingSpinner";
import Header from "@components/Header";
import Badge from "@components/Badge";
import Avatar from "@components/Avatar";
import Card from "@components/Card";
import Sizes from "@src/theme/sizes";
import Colors from "@src/theme/colors";
import Typography from "@src/theme/typography";
import { callAPI, useAPI } from "@api";
import { formatDateAndTime } from "@src/utils/formatters";
import CaseNotFound from "#app/Cases/CaseNotFound";
import CaseComments from "#app/Cases/CaseComments";
import type { ReplyingTo } from "#app/Cases/CaseComments/types";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const imageTypeLabels: Record<string, string> = {
  xray: "X-Ray",
  mri: "MRI",
  ct: "CT Scan",
  ultrasound: "Ultrasound",
  photo: "Photo",
  ecg: "ECG",
  pathology: "Pathology",
};

function CaseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const [caseData, _, isLoadingCaseData] = useAPI(
    "cases$getCaseById",
    null,
    id,
  );
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{
    uri: string;
    type: string;
    description: string;
  } | null>(null);

  const statusColors: Record<string, { bg: string; text: string }> = {
    open: { bg: "rgba(16, 185, 129, 0.15)", text: colors.success },
    in_review: { bg: "rgba(245, 158, 11, 0.15)", text: colors.warning },
    resolved: { bg: "rgba(59, 130, 246, 0.15)", text: colors.info },
    archived: { bg: colors.background.tertiary, text: colors.neutral[400] },
  };

  const handleLike = async () => {
    await callAPI("cases$likeCase", id);
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    showModal({
      title: isSaved ? "Removed from Saved" : "Case Saved",
      message: isSaved
        ? "This case has been removed from your saved cases."
        : "This case has been saved. You can access it from your profile.",
      icon: isSaved ? "bookmark-outline" : "bookmark",
      iconColor: colors.primary[500],
      buttons: [{ text: "OK", primary: true }],
    });
  };

  const handleShare = async () => {
    if (!caseData) return;

    try {
      await Share.share({
        title: caseData.title,
        message: `Check out this medical case on RecoMed: "${caseData.title}"\n\nDiagnosis: ${caseData.diagnosis || "Pending"}\n\nOpen in RecoMed app to view details and contribute.`,
      });
    } catch (_) {
      showModal({
        title: "Share Case",
        message:
          "Case link copied to clipboard! Share it with your colleagues.",
        icon: "share-outline",
        iconColor: colors.primary[500],
        buttons: [{ text: "OK", primary: true }],
      });
    }
  };

  const handleReply = (commentId: string, authorName: string) => {
    setReplyingTo({ id: commentId, name: authorName });
  };

  const handleImagePress = (image: {
    type: string;
    description: string;
    url: string;
  }) => {
    setSelectedImage({
      uri: image.url,
      type: image.type,
      description: image.description,
    });
  };

  const closeImageViewer = () => {
    setSelectedImage(null);
  };

  if (isLoadingCaseData) {
    return <LoadingSpinner fullScreen message="Loading case..." />;
  }

  if (!caseData) {
    return <CaseNotFound />;
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Header
        title="Case Details"
        showBack
        onBack={() => router.back()}
        rightActions={[
          {
            icon: isSaved ? "bookmark" : "bookmark-outline",
            onPress: handleSave,
          },
          {
            icon: "share-outline",
            onPress: () => {
              void handleShare();
            },
          },
        ]}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status & Urgency */}
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusColors[caseData.status].bg },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: statusColors[caseData.status].text },
              ]}
            >
              {caseData.status.replace("_", " ").toUpperCase()}
            </Text>
          </View>
          {caseData.isUrgent && <Badge label="URGENT" variant="error" />}
        </View>

        {/* Title */}
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {caseData.title}
        </Text>

        {/* Author Info */}
        <TouchableOpacity
          style={[
            styles.authorCard,
            { backgroundColor: colors.background.secondary },
          ]}
          onPress={() => router.push(`/physician/${caseData.author.id}`)}
        >
          <Avatar
            name={caseData.author.name}
            uri={caseData.author.avatar}
            size="lg"
            isOnline={caseData.author.isOnline}
            showStatus
          />
          <View style={styles.authorInfo}>
            <Text style={[styles.authorName, { color: colors.text.primary }]}>
              {caseData.author.name}
            </Text>
            <Text style={[styles.authorRole, { color: colors.text.secondary }]}>
              {caseData.author.specialization.charAt(0).toUpperCase() +
                caseData.author.specialization.slice(1)}{" "}
              • {caseData.author.hospital}
            </Text>
            <Text style={[styles.postedDate, { color: colors.text.tertiary }]}>
              Posted {formatDateAndTime(caseData.createdAt, "date")}
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.neutral[500]}
          />
        </TouchableOpacity>

        {/* Patient Info */}
        <Card style={styles.infoCard}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Patient Information
          </Text>
          <View style={styles.infoGrid}>
            <View
              style={[
                styles.infoItem,
                { backgroundColor: colors.background.tertiary },
              ]}
            >
              <Ionicons
                name="person-outline"
                size={18}
                color={colors.neutral[400]}
              />
              <Text style={[styles.infoLabel, { color: colors.text.tertiary }]}>
                Age
              </Text>
              <Text style={[styles.infoValue, { color: colors.text.primary }]}>
                {caseData.patientAge} years
              </Text>
            </View>
            <View
              style={[
                styles.infoItem,
                { backgroundColor: colors.background.tertiary },
              ]}
            >
              <Ionicons
                name="male-female-outline"
                size={18}
                color={colors.neutral[400]}
              />
              <Text style={[styles.infoLabel, { color: colors.text.tertiary }]}>
                Gender
              </Text>
              <Text style={[styles.infoValue, { color: colors.text.primary }]}>
                {caseData.patientGender.charAt(0).toUpperCase() +
                  caseData.patientGender.slice(1)}
              </Text>
            </View>
          </View>
        </Card>

        {/* Symptoms */}
        <Card style={styles.infoCard}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Presenting Symptoms
          </Text>
          <View style={styles.symptomsList}>
            {caseData.symptoms.map((symptom, index) => (
              <View
                key={index}
                style={[
                  styles.symptomChip,
                  { backgroundColor: colors.primary[500] + "20" },
                ]}
              >
                <Text
                  style={[styles.symptomText, { color: colors.primary[500] }]}
                >
                  {symptom}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Description */}
        <Card style={styles.infoCard}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Case Description
          </Text>
          <Text
            style={[styles.descriptionText, { color: colors.text.secondary }]}
          >
            {caseData.description}
          </Text>
        </Card>

        {/* Current Medications */}
        {caseData.currentMedications.length > 0 && (
          <Card style={styles.infoCard}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Current Medications
            </Text>
            {caseData.currentMedications.map((med, index) => (
              <View
                key={index}
                style={[
                  styles.medicationItem,
                  { borderBottomColor: colors.border.default },
                ]}
              >
                <Ionicons
                  name="medical-outline"
                  size={16}
                  color={colors.primary[500]}
                />
                <Text
                  style={[
                    styles.medicationText,
                    { color: colors.text.primary },
                  ]}
                >
                  {med}
                </Text>
              </View>
            ))}
          </Card>
        )}

        {/* Diagnosis */}
        {caseData.diagnosis && (
          <Card
            style={[
              styles.infoCard,
              styles.diagnosisCard,
              {
                backgroundColor: colors.success + "10",
                borderColor: colors.success + "30",
              },
            ]}
          >
            <View style={styles.diagnosisHeader}>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={colors.success}
              />
              <Text style={[styles.diagnosisTitle, { color: colors.success }]}>
                Diagnosis
              </Text>
            </View>
            <Text
              style={[styles.diagnosisText, { color: colors.text.primary }]}
            >
              {caseData.diagnosis}
            </Text>
          </Card>
        )}

        {/* Proposed Treatment */}
        {caseData.proposedTreatment && (
          <Card style={styles.infoCard}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Proposed Treatment
            </Text>
            <Text
              style={[styles.descriptionText, { color: colors.text.secondary }]}
            >
              {caseData.proposedTreatment}
            </Text>
          </Card>
        )}

        {/* Medical Images */}
        {caseData.images.length > 0 && (
          <Card style={styles.infoCard}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Medical Images ({caseData.images.length})
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {caseData.images.map((image) => (
                <TouchableOpacity
                  key={image.id}
                  style={styles.imageContainer}
                  onPress={() => handleImagePress(image)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.imagePlaceholder,
                      { backgroundColor: colors.background.secondary },
                    ]}
                  >
                    <Image
                      source={{
                        uri: image.url,
                      }}
                      style={styles.thumbnailImage}
                      resizeMode="cover"
                    />
                    <View style={styles.imageOverlay}>
                      <Ionicons
                        name="expand-outline"
                        size={20}
                        color="#FFFFFF"
                      />
                    </View>
                    <View style={styles.imageTypeLabel}>
                      <Text style={styles.imagePlaceholderText}>
                        {imageTypeLabels[image.type] || image.type}
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={[
                      styles.imageDescription,
                      { color: colors.text.secondary },
                    ]}
                    numberOfLines={2}
                  >
                    {image.description}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Card>
        )}

        {/* Tags */}
        <View style={styles.tagsContainer}>
          {caseData.tags.map((tag, index) => (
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

        {/* Engagement Stats */}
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
            onPress={() => {
              void handleLike();
            }}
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
              {caseData.likes + (isLiked ? 1 : 0)}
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
              {caseData.views}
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
              {caseData.comments.length}
            </Text>
          </View>
        </View>

        {/* Comments Section */}
        <CaseComments caseData={caseData} onReply={handleReply} />
      </ScrollView>

      {/* Comment Input */}
      <CaseComments.Input
        replyingTo={replyingTo}
        clearReplyingTo={() => setReplyingTo(null)}
      />

      {/* Image Viewer Modal */}
      <Modal
        visible={selectedImage !== null}
        transparent
        animationType="fade"
        onRequestClose={closeImageViewer}
      >
        <View style={styles.imageViewerContainer}>
          <TouchableOpacity
            style={styles.imageViewerClose}
            onPress={closeImageViewer}
          >
            <Ionicons name="close" size={28} color="#FFFFFF" />
          </TouchableOpacity>

          {selectedImage && (
            <>
              <Image
                source={{ uri: selectedImage.uri }}
                style={styles.fullImage}
                resizeMode="contain"
              />
              <View style={styles.imageViewerInfo}>
                <Text style={styles.imageViewerType}>
                  {imageTypeLabels[selectedImage.type] || selectedImage.type}
                </Text>
                <Text style={styles.imageViewerDescription}>
                  {selectedImage.description}
                </Text>
              </View>
            </>
          )}
        </View>
      </Modal>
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
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  statusBadge: {
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  statusText: {
    ...Typography.label.sm,
    fontWeight: "600",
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
  infoCard: {
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
  infoGrid: {
    flexDirection: "row",
    gap: Sizes.spacing.lg,
  },
  infoItem: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.background.secondary,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  infoLabel: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: Sizes.spacing.xs,
  },
  infoValue: {
    ...Typography.title.sm,
    color: Colors.text.primary,
    marginTop: 2,
  },
  symptomsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.sm,
  },
  symptomChip: {
    backgroundColor: Colors.primary[900],
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
  },
  symptomText: {
    ...Typography.label.md,
    color: Colors.primary[300],
  },
  descriptionText: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
    lineHeight: 24,
  },
  medicationItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  medicationText: {
    ...Typography.body.md,
    color: Colors.text.primary,
  },
  diagnosisCard: {
    backgroundColor: Colors.success + "10",
    borderColor: Colors.success + "30",
    borderWidth: 1,
  },
  diagnosisHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  diagnosisTitle: {
    ...Typography.title.md,
    color: Colors.success,
  },
  diagnosisText: {
    ...Typography.body.lg,
    color: Colors.text.primary,
  },
  imageContainer: {
    marginRight: Sizes.spacing.md,
    width: 140,
  },
  imagePlaceholder: {
    width: 140,
    height: 100,
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.spacing.xs,
    overflow: "hidden",
  },
  thumbnailImage: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  imageTypeLabel: {
    position: "absolute",
    bottom: 4,
    left: 4,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  imagePlaceholderText: {
    ...Typography.label.sm,
    color: "#FFFFFF",
  },
  imageDescription: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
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
  imageViewerContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },
  imageViewerClose: {
    position: "absolute",
    top: 50,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  fullImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.6,
  },
  imageViewerInfo: {
    position: "absolute",
    bottom: 80,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  imageViewerType: {
    ...Typography.title.sm,
    color: "#FFFFFF",
    marginBottom: Sizes.spacing.xs,
  },
  imageViewerDescription: {
    ...Typography.body.md,
    color: "rgba(255,255,255,0.8)",
  },
});

export default CaseDetailScreen;
