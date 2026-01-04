import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "@src/context/ThemeContext";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import Badge from "@components/Badge";
import Button from "@components/Button";
import Card from "@components/Card";
import Header from "@components/Header";
import InfoBanner from "@components/InfoBanner";
import ListItem from "@components/ListItem";
import LoadingSpinner from "@components/LoadingSpinner";
import SearchBar from "@components/SearchBar";
import SectionTitle from "@components/SectionTitle";
import { useModal } from "@src/context/ModalContext";
import { callAPI, useAPI } from "@api";
import type { DrugInfo } from "@src/types/drug";

interface SelectedDrug {
  id: string;
  name: string;
  genericName: string;
}

interface InteractionResult {
  drug1: string;
  drug2: string;
  severity: "mild" | "moderate" | "severe";
  description: string;
  recommendation: string;
}

const CATEGORY_KEYS = [
  { label: "Cardiovascular", icon: "heart-outline", colorKey: "cardiology" },
  { label: "Antibiotics", icon: "medical-outline", colorKey: "success" },
  { label: "Pain Relief", icon: "bandage-outline", colorKey: "warning" },
  { label: "Diabetes", icon: "water-outline", colorKey: "info" },
  { label: "Mental Health", icon: "sad-outline", colorKey: "neurology" },
  { label: "Respiratory", icon: "cloud-outline", colorKey: "internal" },
] as const;

function InteractionCheckerScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();

  const [selectedDrugs, setSelectedDrugs] = useState<SelectedDrug[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<DrugInfo[]>([]);
  const [allDrugs] = useAPI("drugs$getAllDrugs");
  const [searching, setSearching] = useState(false);
  const [checking, setChecking] = useState(false);
  const [interactions, setInteractions] = useState<InteractionResult[]>([]);
  const [hasChecked, setHasChecked] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const COMMON_CATEGORIES = CATEGORY_KEYS.map((cat) => ({
    ...cat,
    color: ["success", "warning", "info"].includes(cat.colorKey)
      ? colors[cat.colorKey as "success" | "warning" | "info"]
      : colors.specializations[
          cat.colorKey as keyof typeof colors.specializations
        ],
  }));

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setSelectedCategory(null);

    if (query.length < 1) {
      setSearchResults([]);
      return;
    }

    setSearching(true);
    try {
      const results = await callAPI("drugs$searchDrugs", query);
      const filtered = results?.filter(
        (drug) => !selectedDrugs.some((s) => s.id === drug.id),
      );
      setSearchResults(filtered ?? []);
    } catch (error) {
      console.error("Error searching drugs:", error);
    } finally {
      setSearching(false);
    }
  };

  const handleCategorySelect = async (category: string) => {
    setSelectedCategory(category);
    setSearchQuery("");
    setSearching(true);
    try {
      const results = await callAPI("drugs$getDrugsByCategory", category);
      const filtered = results?.filter(
        (drug) => !selectedDrugs.some((s) => s.id === drug.id),
      );
      setSearchResults(filtered ?? []);
    } catch (error) {
      console.error("Error fetching category:", error);
    } finally {
      setSearching(false);
    }
  };

  const handleClearCategory = () => {
    setSelectedCategory(null);
    setSearchResults([]);
  };

  const handleAddDrug = (drug: DrugInfo) => {
    if (selectedDrugs.length >= 5) {
      showModal({
        title: "Limit Reached",
        message: "You can check up to 5 drugs at a time.",
        icon: "alert-circle",
        iconColor: colors.warning,
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }
    setSelectedDrugs((prev) => [
      ...prev,
      { id: drug.id, name: drug.name, genericName: drug.genericName },
    ]);
    setSearchQuery("");
    setSearchResults([]);
    setHasChecked(false);
    setInteractions([]);
  };

  const handleRemoveDrug = (id: string) => {
    setSelectedDrugs((prev) => prev.filter((d) => d.id !== id));
    setHasChecked(false);
    setInteractions([]);
  };

  const handleCheckInteractions = async () => {
    if (selectedDrugs.length < 2) {
      showModal({
        title: "Select More Drugs",
        message:
          "Please select at least 2 medications to check for interactions.",
        icon: "medical",
        iconColor: colors.primary[500],
        buttons: [{ text: "OK", primary: true }],
      });
      return;
    }

    setChecking(true);

    try {
      const result = await callAPI(
        "drugs$checkInteractions",
        selectedDrugs.map((d) => d.id),
      );
      const interactionResults: InteractionResult[] = (
        result?.interactions ?? []
      ).map((int) => ({
        drug1: int.drug1.name,
        drug2: int.drug2.name,
        severity: int.severity,
        description: int.description,
        recommendation:
          int.severity === "severe"
            ? "Consider alternative medications or close monitoring required."
            : int.severity === "moderate"
              ? "Dosage adjustment may be necessary. Monitor patient closely."
              : "No immediate action required. Continue standard monitoring.",
      }));
      setInteractions(interactionResults);
      setHasChecked(true);
    } catch (error) {
      console.error("Error checking interactions:", error);
      showModal({
        title: "Error",
        message: "Failed to check drug interactions. Please try again.",
        icon: "alert-circle",
        iconColor: colors.error,
        buttons: [{ text: "OK", primary: true }],
      });
    } finally {
      setChecking(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "severe":
        return colors.error;
      case "moderate":
        return colors.warning;
      default:
        return colors.info;
    }
  };

  if (!allDrugs) {
    return <LoadingSpinner fullScreen message="Loading drugs..." />;
  }

  const availableDrugs = allDrugs.filter(
    (drug) => !selectedDrugs.some((s) => s.id === drug.id),
  );

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="Interaction Checker"
        showBack
        onBack={() => router.back()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Instructions */}
        <InfoBanner
          variant="info"
          title="How to Use"
          message="Add up to 5 medications to check for potential drug-drug interactions. Search and select each medication, then tap 'Check Interactions'."
          containerStyle={styles.instructionsCard}
        />

        {/* Search */}
        <View style={styles.searchSection}>
          <SectionTitle title="Add Medications" />
          <SearchBar
            value={searchQuery}
            onChangeText={(text) => {
              void handleSearch(text);
            }}
            placeholder="Search medications..."
          />

          {/* Category Filter */}
          {selectedCategory && (
            <View
              style={[
                styles.categoryFilterBadge,
                { backgroundColor: colors.primary[500] + "15" },
              ]}
            >
              <Text
                style={[
                  styles.categoryFilterText,
                  { color: colors.primary[500] },
                ]}
              >
                Category: {selectedCategory}
              </Text>
              <TouchableOpacity onPress={handleClearCategory}>
                <Ionicons name="close" size={16} color={colors.primary[500]} />
              </TouchableOpacity>
            </View>
          )}

          {/* Search Results */}
          {searching && (
            <View style={styles.searchLoading}>
              <LoadingSpinner message="Searching..." />
            </View>
          )}

          {searchResults.length > 0 && (
            <Card style={styles.resultsCard}>
              {searchResults.slice(0, 8).map((drug, index) => (
                <ListItem
                  key={drug.id}
                  icon="medical"
                  iconColor={colors.primary[500]}
                  iconBackground={colors.primary[500] + "20"}
                  title={drug.name}
                  subtitle={drug.genericName}
                  onPress={() => handleAddDrug(drug)}
                  showChevron={false}
                  showBorder={index < Math.min(searchResults.length, 8) - 1}
                  rightElement={
                    <Ionicons
                      name="add-circle"
                      size={24}
                      color={colors.primary[500]}
                    />
                  }
                />
              ))}
            </Card>
          )}

          {/* Browse by Category */}
          {searchQuery.length === 0 &&
            !selectedCategory &&
            searchResults.length === 0 && (
              <View style={styles.browseSection}>
                <Text
                  style={[
                    styles.browseSectionTitle,
                    { color: colors.text.secondary },
                  ]}
                >
                  Or browse by category
                </Text>
                <View style={styles.categoriesGrid}>
                  {COMMON_CATEGORIES.map((category, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.categoryCard,
                        { backgroundColor: colors.background.secondary },
                      ]}
                      onPress={() => {
                        void handleCategorySelect(category.label);
                      }}
                    >
                      <View
                        style={[
                          styles.categoryIcon,
                          { backgroundColor: category.color + "20" },
                        ]}
                      >
                        <Ionicons
                          name={category.icon}
                          size={20}
                          color={category.color}
                        />
                      </View>
                      <Text
                        style={[
                          styles.categoryLabel,
                          { color: colors.text.secondary },
                        ]}
                        numberOfLines={1}
                      >
                        {category.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* All Medications */}
                <Text
                  style={[
                    styles.browseSectionTitle,
                    {
                      color: colors.text.secondary,
                      marginTop: Sizes.spacing.lg,
                    },
                  ]}
                >
                  All medications
                </Text>
                <Card style={styles.resultsCard}>
                  {availableDrugs.slice(0, 6).map((drug, index) => (
                    <ListItem
                      key={drug.id}
                      icon="medical"
                      iconColor={colors.primary[500]}
                      iconBackground={colors.primary[500] + "20"}
                      title={drug.name}
                      subtitle={drug.genericName}
                      onPress={() => handleAddDrug(drug)}
                      showChevron={false}
                      showBorder={
                        index < Math.min(availableDrugs.length, 6) - 1
                      }
                      rightElement={
                        <Ionicons
                          name="add-circle"
                          size={24}
                          color={colors.primary[500]}
                        />
                      }
                    />
                  ))}
                </Card>
              </View>
            )}
        </View>

        {/* Selected Drugs */}
        {selectedDrugs.length > 0 && (
          <View style={styles.selectedSection}>
            <SectionTitle
              title={`Selected Medications (${selectedDrugs.length}/5)`}
            />
            <View style={styles.selectedDrugs}>
              {selectedDrugs.map((drug) => (
                <View
                  key={drug.id}
                  style={[
                    styles.selectedDrugChip,
                    {
                      backgroundColor: colors.primary[500] + "15",
                      borderColor: colors.primary[500] + "30",
                    },
                  ]}
                >
                  <Ionicons
                    name="medical"
                    size={16}
                    color={colors.primary[500]}
                  />
                  <Text
                    style={[
                      styles.selectedDrugName,
                      { color: colors.primary[500] },
                    ]}
                  >
                    {drug.name}
                  </Text>
                  <TouchableOpacity onPress={() => handleRemoveDrug(drug.id)}>
                    <Ionicons
                      name="close"
                      size={18}
                      color={colors.text.tertiary}
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Check Button */}
        {selectedDrugs.length >= 2 && (
          <Button
            title={checking ? "Checking..." : "Check Interactions"}
            onPress={() => {
              void handleCheckInteractions();
            }}
            loading={checking}
            fullWidth
            size="lg"
            style={styles.checkButton}
          />
        )}

        {/* Results */}
        {hasChecked && (
          <View style={styles.resultsSection}>
            <SectionTitle title="Results" />

            {interactions.length === 0 ? (
              <InfoBanner
                variant="success"
                title="No Interactions Found"
                message="No significant drug-drug interactions were detected between the selected medications."
                icon="checkmark-circle"
              />
            ) : (
              <>
                <Card style={styles.summaryCard}>
                  <View style={styles.summaryRow}>
                    <View style={styles.summaryItem}>
                      <Text
                        style={[styles.summaryCount, { color: colors.error }]}
                      >
                        {
                          interactions.filter((i) => i.severity === "severe")
                            .length
                        }
                      </Text>
                      <Text
                        style={[
                          styles.summaryLabel,
                          { color: colors.text.tertiary },
                        ]}
                      >
                        Severe
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.summaryDivider,
                        { backgroundColor: colors.border.default },
                      ]}
                    />
                    <View style={styles.summaryItem}>
                      <Text
                        style={[styles.summaryCount, { color: colors.warning }]}
                      >
                        {
                          interactions.filter((i) => i.severity === "moderate")
                            .length
                        }
                      </Text>
                      <Text
                        style={[
                          styles.summaryLabel,
                          { color: colors.text.tertiary },
                        ]}
                      >
                        Moderate
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.summaryDivider,
                        { backgroundColor: colors.border.default },
                      ]}
                    />
                    <View style={styles.summaryItem}>
                      <Text
                        style={[styles.summaryCount, { color: colors.info }]}
                      >
                        {
                          interactions.filter((i) => i.severity === "mild")
                            .length
                        }
                      </Text>
                      <Text
                        style={[
                          styles.summaryLabel,
                          { color: colors.text.tertiary },
                        ]}
                      >
                        Mild
                      </Text>
                    </View>
                  </View>
                </Card>

                {interactions.map((interaction, index) => (
                  <Card key={index} style={styles.interactionCard}>
                    <View style={styles.interactionHeader}>
                      <View style={styles.interactionDrugs}>
                        <Text
                          style={[
                            styles.interactionDrugName,
                            { color: colors.text.primary },
                          ]}
                        >
                          {interaction.drug1}
                        </Text>
                        <Ionicons
                          name="swap-horizontal"
                          size={16}
                          color={colors.neutral[400]}
                        />
                        <Text
                          style={[
                            styles.interactionDrugName,
                            { color: colors.text.primary },
                          ]}
                        >
                          {interaction.drug2}
                        </Text>
                      </View>
                      <Badge
                        label={interaction.severity.toUpperCase()}
                        variant={
                          interaction.severity === "severe"
                            ? "error"
                            : interaction.severity === "moderate"
                              ? "warning"
                              : "info"
                        }
                        size="sm"
                      />
                    </View>
                    <Text
                      style={[
                        styles.interactionDescription,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {interaction.description}
                    </Text>
                    <View
                      style={[
                        styles.recommendationBox,
                        { backgroundColor: colors.background.tertiary },
                      ]}
                    >
                      <Ionicons
                        name="bulb-outline"
                        size={16}
                        color={getSeverityColor(interaction.severity)}
                      />
                      <Text
                        style={[
                          styles.recommendationText,
                          { color: colors.text.secondary },
                        ]}
                      >
                        {interaction.recommendation}
                      </Text>
                    </View>
                  </Card>
                ))}
              </>
            )}
          </View>
        )}

        {/* Disclaimer */}
        <InfoBanner
          variant="warning"
          title="Important Disclaimer"
          message="This tool is for informational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare provider before making any medication changes."
          containerStyle={styles.disclaimerCard}
        />
      </ScrollView>
    </View>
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
    paddingBottom: Sizes.spacing.xxxl,
  },
  instructionsCard: {
    marginBottom: Sizes.spacing.lg,
  },
  searchSection: {
    marginBottom: Sizes.spacing.lg,
  },
  searchLoading: {
    paddingVertical: Sizes.spacing.lg,
  },
  resultsCard: {
    marginTop: Sizes.spacing.md,
    padding: 0,
    overflow: "hidden",
  },
  categoryFilterBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    marginTop: Sizes.spacing.sm,
  },
  categoryFilterText: {
    ...Typography.label.md,
  },
  browseSection: {
    marginTop: Sizes.spacing.lg,
  },
  browseSectionTitle: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.md,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.sm,
  },
  categoryCard: {
    width: "30%",
    alignItems: "center",
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.spacing.xs,
  },
  categoryLabel: {
    ...Typography.label.sm,
    textAlign: "center",
  },
  selectedSection: {
    marginBottom: Sizes.spacing.lg,
  },
  selectedDrugs: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.sm,
  },
  selectedDrugChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
  },
  selectedDrugName: {
    ...Typography.label.md,
  },
  checkButton: {
    marginBottom: Sizes.spacing.xl,
  },
  resultsSection: {
    marginBottom: Sizes.spacing.lg,
  },
  summaryCard: {
    marginBottom: Sizes.spacing.md,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  summaryItem: {
    alignItems: "center",
    flex: 1,
  },
  summaryCount: {
    ...Typography.headline.md,
  },
  summaryLabel: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  summaryDivider: {
    width: 1,
    height: 40,
  },
  interactionCard: {
    marginBottom: Sizes.spacing.sm,
  },
  interactionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Sizes.spacing.sm,
  },
  interactionDrugs: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    flex: 1,
  },
  interactionDrugName: {
    ...Typography.label.md,
  },
  interactionDescription: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.md,
    lineHeight: 22,
  },
  recommendationBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Sizes.spacing.sm,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  recommendationText: {
    ...Typography.body.sm,
    flex: 1,
    lineHeight: 20,
  },
  disclaimerCard: {
    marginTop: Sizes.spacing.lg,
  },
});

export default InteractionCheckerScreen;
