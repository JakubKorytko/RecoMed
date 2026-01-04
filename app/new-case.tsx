import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Button from "@components/Button";
import Card from "@components/Card";
import ChipSelector from "@components/ChipSelector";
import FormField from "@components/FormField";
import Header from "@components/Header";
import InfoBanner from "@components/InfoBanner";
import ListItem from "@components/ListItem";
import SectionTitle from "@components/SectionTitle";

import { useTheme } from "@src/context/ThemeContext";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useModal } from "@src/context/ModalContext";

interface UploadedImage {
  id: string;
  name: string;
  type: "xray" | "mri" | "ct" | "ultrasound" | "photo" | "ecg" | "pathology";
}

const SYMPTOM_SUGGESTIONS = [
  "fever",
  "headache",
  "fatigue",
  "nausea",
  "chest pain",
  "shortness of breath",
  "cough",
  "dizziness",
  "abdominal pain",
  "joint pain",
  "rash",
  "swelling",
];

const TAG_SUGGESTIONS = [
  "cardiology",
  "neurology",
  "oncology",
  "pediatrics",
  "emergency",
  "internal-medicine",
  "radiology",
  "surgery",
  "infectious-disease",
];

const IMAGE_TYPE_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  xray: "scan-outline",
  mri: "fitness-outline",
  ct: "fitness-outline",
  ultrasound: "pulse-outline",
  ecg: "pulse-outline",
  photo: "image-outline",
  pathology: "flask-outline",
};

function NewCaseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { showModal } = useModal();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientGender, setPatientGender] = useState<
    "male" | "female" | "other"
  >("male");
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState("");
  const [currentMedications, setCurrentMedications] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [proposedTreatment, setProposedTreatment] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [isUrgent, setIsUrgent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);

  const handleUploadImage = () => {
    showModal({
      title: "Upload Medical Image",
      message: "Choose an image source",
      icon: "camera-outline",
      buttons: [
        {
          text: "Take Photo",
          onPress: () => showImageTypeSelector("camera"),
          primary: true,
        },
        {
          text: "Choose from Library",
          onPress: () => showImageTypeSelector("library"),
        },
        { text: "Cancel", style: "cancel" },
      ],
    });
  };

  const showImageTypeSelector = (_source: "camera" | "library") => {
    showModal({
      title: "Select Image Type",
      message: "What type of medical image is this?",
      icon: "document-outline",
      buttons: [
        { text: "X-Ray", onPress: () => addMockImage("xray", "X-Ray") },
        { text: "MRI", onPress: () => addMockImage("mri", "MRI") },
        { text: "CT Scan", onPress: () => addMockImage("ct", "CT Scan") },
        {
          text: "Ultrasound",
          onPress: () => addMockImage("ultrasound", "Ultrasound"),
        },
        { text: "ECG", onPress: () => addMockImage("ecg", "ECG") },
        { text: "Photo", onPress: () => addMockImage("photo", "Photo") },
        {
          text: "Pathology",
          onPress: () => addMockImage("pathology", "Pathology"),
        },
        { text: "Cancel", style: "cancel" },
      ],
    });
  };

  const addMockImage = (type: UploadedImage["type"], label: string) => {
    const newImage: UploadedImage = {
      id: `img-${Date.now()}`,
      name: `${label}_${uploadedImages.length + 1}.jpg`,
      type,
    };
    setUploadedImages((prev) => [...prev, newImage]);
    setTimeout(() => {
      showModal({
        title: "Image Added",
        message: `${label} image has been added to your case.`,
        icon: "checkmark-circle",
        iconColor: colors.success,
        buttons: [{ text: "OK", primary: true }],
      });
    }, 100);
  };

  const removeImage = (id: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== id));
  };

  const toggleSymptom = (symptom: string) => {
    setSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom],
    );
  };

  const addCustomSymptom = () => {
    if (
      customSymptom.trim() &&
      !symptoms.includes(customSymptom.trim().toLowerCase())
    ) {
      setSymptoms((prev) => [...prev, customSymptom.trim().toLowerCase()]);
      setCustomSymptom("");
    }
  };

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      showModal({
        title: "Missing Information",
        message: "Please enter a case title.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }
    if (!description.trim()) {
      showModal({
        title: "Missing Information",
        message: "Please enter a case description.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }
    if (!patientAge.trim()) {
      showModal({
        title: "Missing Information",
        message: "Please enter patient age.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }
    if (symptoms.length === 0) {
      showModal({
        title: "Missing Information",
        message: "Please add at least one symptom.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    showModal({
      title: "Case Submitted",
      message:
        "Your case has been submitted successfully and is now visible to the community.",
      icon: "checkmark-circle",
      iconColor: colors.success,
      buttons: [{ text: "OK", onPress: () => router.back(), primary: true }],
    });

    setSubmitting(false);
  };

  const customSymptoms = symptoms.filter(
    (s) => !SYMPTOM_SUGGESTIONS.includes(s),
  );

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Header title="New Case" showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Urgent Toggle */}
        <InfoBanner
          variant="error"
          title="Mark as Urgent"
          message="Urgent cases get priority visibility"
          icon="warning"
          rightElement={
            <Switch
              value={isUrgent}
              onValueChange={setIsUrgent}
              trackColor={{ false: colors.neutral[400], true: colors.error }}
              thumbColor="#FFFFFF"
            />
          }
          containerStyle={styles.urgentCard}
        />

        {/* Title */}
        <FormField
          label="Case Title"
          required
          placeholder="Brief, descriptive title for the case"
          value={title}
          onChangeText={setTitle}
          maxLength={150}
          showCharCount
        />

        {/* Patient Information */}
        <View style={styles.section}>
          <SectionTitle title="Patient Information *" />
          <View style={styles.patientRow}>
            <View style={styles.ageInput}>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background.secondary,
                    borderColor: colors.border.default,
                    color: colors.text.primary,
                  },
                ]}
                placeholder="Age"
                placeholderTextColor={colors.neutral[500]}
                value={patientAge}
                onChangeText={setPatientAge}
                keyboardType="numeric"
                maxLength={3}
              />
            </View>
            <View style={styles.genderButtons}>
              {(["male", "female", "other"] as const).map((gender) => (
                <TouchableOpacity
                  key={gender}
                  style={[
                    styles.genderButton,
                    {
                      backgroundColor: colors.background.secondary,
                      borderColor: colors.border.default,
                    },
                    patientGender === gender && {
                      backgroundColor: colors.primary[500],
                      borderColor: colors.primary[500],
                    },
                  ]}
                  onPress={() => setPatientGender(gender)}
                >
                  <Text
                    style={[
                      styles.genderButtonText,
                      { color: colors.text.secondary },
                      patientGender === gender && { color: "#FFFFFF" },
                    ]}
                  >
                    {gender.charAt(0).toUpperCase() + gender.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Symptoms */}
        <View style={styles.section}>
          <SectionTitle title="Presenting Symptoms *" />
          <ChipSelector
            options={SYMPTOM_SUGGESTIONS}
            selected={symptoms}
            onToggle={toggleSymptom}
          />
          <View style={styles.addSymptomRow}>
            <TextInput
              style={[
                styles.input,
                styles.addSymptomInput,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                  color: colors.text.primary,
                },
              ]}
              placeholder="Add custom symptom"
              placeholderTextColor={colors.neutral[500]}
              value={customSymptom}
              onChangeText={setCustomSymptom}
              onSubmitEditing={addCustomSymptom}
            />
            <TouchableOpacity
              style={[
                styles.addButton,
                { backgroundColor: colors.primary[500] },
              ]}
              onPress={addCustomSymptom}
            >
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          {customSymptoms.length > 0 && (
            <View style={styles.customSymptoms}>
              {customSymptoms.map((symptom) => (
                <TouchableOpacity
                  key={symptom}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: colors.primary[500],
                      borderColor: colors.primary[500],
                    },
                  ]}
                  onPress={() => toggleSymptom(symptom)}
                >
                  <Text style={[styles.chipText, { color: "#FFFFFF" }]}>
                    {symptom}
                  </Text>
                  <Ionicons name="close" size={14} color="#FFFFFF" />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Description */}
        <FormField
          label="Case Description"
          required
          placeholder="Provide detailed case history, presentation, and relevant clinical findings..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={6}
        />

        {/* Current Medications */}
        <FormField
          label="Current Medications"
          placeholder="List current medications with dosages (one per line)"
          value={currentMedications}
          onChangeText={setCurrentMedications}
          multiline
          numberOfLines={3}
        />

        {/* Diagnosis */}
        <FormField
          label="Working Diagnosis"
          placeholder="Your suspected diagnosis (optional)"
          value={diagnosis}
          onChangeText={setDiagnosis}
        />

        {/* Proposed Treatment */}
        <FormField
          label="Proposed Treatment"
          placeholder="Your treatment considerations or questions for the community"
          value={proposedTreatment}
          onChangeText={setProposedTreatment}
          multiline
          numberOfLines={3}
        />

        {/* Medical Images */}
        <View style={styles.section}>
          <SectionTitle title="Medical Images" />
          <TouchableOpacity
            style={[
              styles.imageUploadButton,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
            onPress={handleUploadImage}
          >
            <Ionicons
              name="cloud-upload-outline"
              size={32}
              color={colors.neutral[400]}
            />
            <Text
              style={[styles.imageUploadText, { color: colors.text.secondary }]}
            >
              Tap to upload images
            </Text>
            <Text
              style={[styles.imageUploadHint, { color: colors.text.tertiary }]}
            >
              X-rays, MRIs, CT scans, ECGs, or photos
            </Text>
          </TouchableOpacity>

          {uploadedImages.length > 0 && (
            <Card style={styles.uploadedImagesCard}>
              {uploadedImages.map((image, index) => (
                <ListItem
                  key={image.id}
                  icon={IMAGE_TYPE_ICONS[image.type] || "image-outline"}
                  iconColor={colors.primary[500]}
                  iconBackground={colors.primary[500] + "20"}
                  title={image.name}
                  subtitle={image.type.toUpperCase()}
                  showChevron={false}
                  showBorder={index < uploadedImages.length - 1}
                  rightElement={
                    <TouchableOpacity
                      onPress={() => removeImage(image.id)}
                      style={{ padding: Sizes.spacing.xs }}
                    >
                      <Ionicons
                        name="close-circle"
                        size={24}
                        color={colors.error}
                      />
                    </TouchableOpacity>
                  }
                />
              ))}
            </Card>
          )}
        </View>

        {/* Tags */}
        <View style={styles.section}>
          <SectionTitle title="Tags" />
          <ChipSelector
            options={TAG_SUGGESTIONS}
            selected={tags}
            onToggle={toggleTag}
            prefix="#"
            showCheckmark={false}
          />
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View
        style={[
          styles.footer,
          {
            paddingBottom: insets.bottom + Sizes.spacing.md,
            backgroundColor: colors.background.secondary,
            borderTopColor: colors.border.default,
          },
        ]}
      >
        <Button
          title={submitting ? "Submitting..." : "Submit Case"}
          onPress={() => {
            void handleSubmit();
          }}
          loading={submitting}
          fullWidth
          size="lg"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
  },
  urgentCard: {
    marginBottom: Sizes.spacing.lg,
  },
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  input: {
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    ...Typography.body.md,
  },
  patientRow: {
    flexDirection: "row",
    gap: Sizes.spacing.md,
  },
  ageInput: {
    width: 80,
  },
  genderButtons: {
    flex: 1,
    flexDirection: "row",
    gap: Sizes.spacing.sm,
  },
  genderButton: {
    flex: 1,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    alignItems: "center",
  },
  genderButtonText: {
    ...Typography.label.md,
  },
  addSymptomRow: {
    flexDirection: "row",
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  addSymptomInput: {
    flex: 1,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
  },
  customSymptoms: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
  },
  chipText: {
    ...Typography.label.md,
  },
  imageUploadButton: {
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 2,
    borderStyle: "dashed",
    paddingVertical: Sizes.spacing.xxl,
    alignItems: "center",
  },
  imageUploadText: {
    ...Typography.label.lg,
    marginTop: Sizes.spacing.sm,
  },
  imageUploadHint: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.xs,
  },
  uploadedImagesCard: {
    marginTop: Sizes.spacing.md,
    padding: 0,
    overflow: "hidden",
  },
  footer: {
    padding: Sizes.spacing.lg,
    borderTopWidth: 1,
  },
});

export default NewCaseScreen;
