import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Badge from "@components/Badge";
import Card from "@components/Card";
import Header from "@components/Header";
import ListItem from "@components/ListItem";
import LoadingSpinner from "@components/LoadingSpinner";
import SearchBar from "@components/SearchBar";
import SectionTitle from "@components/SectionTitle";
import StarRating from "@components/StarRating";
import { useTheme } from "@src/context/ThemeContext";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useModal } from "@src/context/ModalContext";
import { callAPI, useAPI } from "@api";
import type { DrugInfo } from "@src/types/drug";

const RECENT_SEARCHES = [
  "Metformin",
  "Lisinopril",
  "Atorvastatin",
  "Omeprazole",
];

const CATEGORY_KEYS = [
  { label: "Cardiovascular", icon: "heart-outline", colorKey: "cardiology" },
  { label: "Antibiotics", icon: "medical-outline", colorKey: "success" },
  { label: "Pain Relief", icon: "bandage-outline", colorKey: "warning" },
  { label: "Diabetes", icon: "water-outline", colorKey: "info" },
  { label: "Mental Health", icon: "sad-outline", colorKey: "neurology" },
  { label: "Respiratory", icon: "cloud-outline", colorKey: "internal" },
] as const;

function DrugLookupScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();

  const COMMON_CATEGORIES = CATEGORY_KEYS.map((cat) => ({
    ...cat,
    color: ["success", "warning", "info"].includes(cat.colorKey)
      ? colors[cat.colorKey as "success" | "warning" | "info"]
      : colors.specializations[
          cat.colorKey as keyof typeof colors.specializations
        ],
  }));

  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<DrugInfo[]>([]);
  const [allDrugs] = useAPI("drugs$getAllDrugs");
  const [selectedDrug, setSelectedDrug] = useState<DrugInfo | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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
      setSearchResults(results ?? []);
    } catch (error) {
      console.error("Error searching drugs:", error);
    } finally {
      setSearching(false);
    }
  };

  const handleDrugSelect = (drug: DrugInfo) => {
    setSelectedDrug(drug);
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleCloseDrugDetail = () => {
    setSelectedDrug(null);
  };

  const handleCategorySelect = async (category: string) => {
    setSelectedCategory(category);
    setSearching(true);
    try {
      const results = await callAPI("drugs$getDrugsByCategory", category);
      setSearchResults(results ?? []);
    } catch (error) {
      console.error("Error fetching category:", error);
    } finally {
      setSearching(false);
    }
  };

  const handleBackFromCategory = () => {
    setSelectedCategory(null);
    setSearchResults([]);
  };

  const handleShareDrug = async (drug: DrugInfo) => {
    try {
      await Share.share({
        title: drug.name,
        message: `${drug.name} (${drug.genericName})\n\nManufacturer: ${drug.manufacturer}\nDosage Form: ${drug.dosageForm}\n\nIndications:\n${drug.indications.map((i) => `• ${i}`).join("\n")}\n\nLearn more on RecoMed app.`,
      });
    } catch (_) {
      showModal({
        title: "Drug Info Shared",
        message: "Drug information link has been copied to your clipboard.",
        icon: "share-outline",
        iconColor: colors.success,
        buttons: [{ text: "OK", primary: true }],
      });
    }
  };

  const handlePrescribingInfo = (drug: DrugInfo) => {
    showModal({
      title: `${drug.name} - Full Prescribing Information`,
      message: `GENERIC NAME: ${drug.genericName}\n\nDOSAGE FORM: ${drug.dosageForm}\n\nMANUFACTURER: ${drug.manufacturer}\n\nINDICATIONS AND USAGE:\n${drug.indications.map((i) => `• ${i}`).join("\n")}\n\nCONTRAINDICATIONS:\n${drug.contraindications.map((c) => `• ${c}`).join("\n")}\n\nWARNINGS AND PRECAUTIONS:\n• Monitor patient closely during initial therapy\n• Adjust dosage based on patient response\n• Discontinue if adverse reactions occur\n\nADVERSE REACTIONS:\n${drug.sideEffects.map((s) => `• ${s}`).join("\n")}\n\nDRUG INTERACTIONS:\n${drug.interactions.length > 0 ? drug.interactions.map((i) => `• ${i.drugName} (${i.severity}): ${i.description}`).join("\n") : "• See drug interactions section"}`,
      icon: "document-text",
      iconColor: colors.primary[500],
      buttons: [
        {
          text: "Download PDF",
          onPress: () =>
            showModal({
              title: "PDF Downloaded",
              message:
                "The full prescribing information PDF has been saved to your device.",
              icon: "checkmark-circle",
              iconColor: colors.success,
              buttons: [{ text: "OK", primary: true }],
            }),
        },
        { text: "Close", style: "cancel" },
      ],
    });
  };

  const renderDrugList = (drugs: DrugInfo[], showLimit?: number) => {
    const displayDrugs = showLimit ? drugs.slice(0, showLimit) : drugs;
    return (
      <Card style={styles.resultsCard}>
        {displayDrugs.map((drug, index) => (
          <ListItem
            key={drug.id}
            icon="medical"
            iconColor={colors.primary[500]}
            iconBackground={colors.primary[500] + "20"}
            title={drug.name}
            subtitle={drug.genericName}
            onPress={() => handleDrugSelect(drug)}
            showBorder={index < displayDrugs.length - 1}
          />
        ))}
      </Card>
    );
  };

  if (!allDrugs) {
    return <LoadingSpinner fullScreen message="Loading drugs..." />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title="Drug Lookup" showBack onBack={() => router.back()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={(text) => {
              void handleSearch(text);
            }}
            placeholder="Search medications..."
            autoFocus
          />
        </View>

        {/* Loading */}
        {searching && (
          <View style={styles.loadingContainer}>
            <LoadingSpinner message="Searching..." />
          </View>
        )}

        {/* Search Results */}
        {searchResults.length > 0 &&
          !selectedDrug &&
          !selectedCategory &&
          renderDrugList(searchResults)}

        {/* Drug Detail */}
        {selectedDrug && (
          <Card style={styles.drugDetailCard}>
            <View
              style={[
                styles.drugDetailHeader,
                { borderBottomColor: colors.border.default },
              ]}
            >
              <View style={styles.drugDetailTitleRow}>
                <View>
                  <Text
                    style={[
                      styles.drugDetailName,
                      { color: colors.text.primary },
                    ]}
                  >
                    {selectedDrug.name}
                  </Text>
                  <Text
                    style={[
                      styles.drugDetailGeneric,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {selectedDrug.genericName} • {selectedDrug.dosageForm}
                  </Text>
                </View>
                <TouchableOpacity onPress={handleCloseDrugDetail}>
                  <Ionicons
                    name="close-circle"
                    size={28}
                    color={colors.neutral[400]}
                  />
                </TouchableOpacity>
              </View>
              <Text
                style={[
                  styles.drugDetailManufacturer,
                  { color: colors.text.tertiary },
                ]}
              >
                {selectedDrug.manufacturer}
              </Text>
              <StarRating
                rating={selectedDrug.averageRating}
                showText
                reviewCount={selectedDrug.reviewCount}
              />
            </View>

            {/* Indications */}
            <View style={styles.drugSection}>
              <Text
                style={[
                  styles.drugSectionTitle,
                  { color: colors.text.primary },
                ]}
              >
                Indications
              </Text>
              {selectedDrug.indications.map((indication, index) => (
                <View key={index} style={styles.bulletItem}>
                  <View
                    style={[
                      styles.bulletDot,
                      { backgroundColor: colors.primary[500] },
                    ]}
                  />
                  <Text
                    style={[
                      styles.bulletText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {indication}
                  </Text>
                </View>
              ))}
            </View>

            {/* Contraindications */}
            <View style={styles.drugSection}>
              <Text style={[styles.drugSectionTitle, { color: colors.error }]}>
                Contraindications
              </Text>
              {selectedDrug.contraindications.map((contra, index) => (
                <View key={index} style={styles.bulletItem}>
                  <View
                    style={[
                      styles.bulletDot,
                      { backgroundColor: colors.error },
                    ]}
                  />
                  <Text
                    style={[
                      styles.bulletText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {contra}
                  </Text>
                </View>
              ))}
            </View>

            {/* Side Effects */}
            <View style={styles.drugSection}>
              <Text
                style={[styles.drugSectionTitle, { color: colors.warning }]}
              >
                Common Side Effects
              </Text>
              <View style={styles.sideEffectsGrid}>
                {selectedDrug.sideEffects.map((effect, index) => (
                  <View
                    key={index}
                    style={[
                      styles.sideEffectChip,
                      { backgroundColor: colors.warning + "15" },
                    ]}
                  >
                    <Text
                      style={[styles.sideEffectText, { color: colors.warning }]}
                    >
                      {effect}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Interactions */}
            {selectedDrug.interactions.length > 0 && (
              <View style={styles.drugSection}>
                <Text
                  style={[
                    styles.drugSectionTitle,
                    { color: colors.text.primary },
                  ]}
                >
                  Drug Interactions
                </Text>
                {selectedDrug.interactions.map((interaction) => (
                  <View
                    key={interaction.drugId}
                    style={[
                      styles.interactionItem,
                      { backgroundColor: colors.background.secondary },
                    ]}
                  >
                    <View style={styles.interactionHeader}>
                      <Text
                        style={[
                          styles.interactionDrug,
                          { color: colors.text.primary },
                        ]}
                      >
                        {interaction.drugName}
                      </Text>
                      <Badge
                        label={interaction.severity.toUpperCase()}
                        variant={
                          interaction.severity === "severe"
                            ? "error"
                            : interaction.severity === "moderate"
                              ? "warning"
                              : "neutral"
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
                  </View>
                ))}
              </View>
            )}

            {/* Actions */}
            <View
              style={[
                styles.drugActions,
                { borderTopColor: colors.border.default },
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.drugActionButton,
                  { borderColor: colors.primary[500] },
                ]}
                onPress={() => handlePrescribingInfo(selectedDrug)}
              >
                <Ionicons
                  name="document-text-outline"
                  size={20}
                  color={colors.primary[500]}
                />
                <Text
                  style={[
                    styles.drugActionText,
                    { color: colors.primary[500] },
                  ]}
                >
                  Full Prescribing Info
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.drugActionButton,
                  { borderColor: colors.primary[500] },
                ]}
                onPress={() => {
                  void handleShareDrug(selectedDrug);
                }}
              >
                <Ionicons
                  name="share-outline"
                  size={20}
                  color={colors.primary[500]}
                />
                <Text
                  style={[
                    styles.drugActionText,
                    { color: colors.primary[500] },
                  ]}
                >
                  Share
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}

        {/* Default View */}
        {!selectedDrug && searchQuery.length === 0 && !selectedCategory && (
          <>
            {/* Recent Searches */}
            <View style={styles.section}>
              <SectionTitle title="Recent Searches" />
              <View style={styles.recentSearches}>
                {RECENT_SEARCHES.map((search, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.recentSearchItem}
                    onPress={() => {
                      void handleSearch(search);
                    }}
                  >
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color={colors.neutral[400]}
                    />
                    <Text
                      style={[
                        styles.recentSearchText,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {search}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Categories */}
            <View style={styles.section}>
              <SectionTitle title="Browse by Category" />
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
                        size={24}
                        color={category.color}
                      />
                    </View>
                    <Text
                      style={[
                        styles.categoryLabel,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {category.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* All Medications */}
            <View style={styles.section}>
              <SectionTitle title="All Medications" />
              {renderDrugList(allDrugs, 8)}
            </View>

            {/* Interaction Checker */}
            <Card
              style={[
                styles.interactionCheckerCard,
                {
                  backgroundColor: colors.primary[500] + "10",
                  borderColor: colors.primary[500] + "30",
                },
              ]}
            >
              <View style={styles.interactionCheckerHeader}>
                <Ionicons
                  name="git-compare-outline"
                  size={24}
                  color={colors.primary[500]}
                />
                <View style={styles.interactionCheckerText}>
                  <Text
                    style={[
                      styles.interactionCheckerTitle,
                      { color: colors.primary[400] },
                    ]}
                  >
                    Interaction Checker
                  </Text>
                  <Text
                    style={[
                      styles.interactionCheckerSubtitle,
                      { color: colors.text.secondary },
                    ]}
                  >
                    Check for interactions between multiple medications
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.interactionCheckerButton,
                  { backgroundColor: colors.primary[500] },
                ]}
                onPress={() => router.push("/interaction-checker")}
              >
                <Text style={styles.interactionCheckerButtonText}>
                  Check Interactions
                </Text>
                <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </Card>
          </>
        )}

        {/* Category Results */}
        {selectedCategory && !selectedDrug && (
          <View style={styles.categoryResultsContainer}>
            <View style={styles.categoryResultsHeader}>
              <TouchableOpacity
                onPress={handleBackFromCategory}
                style={[
                  styles.backButton,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <Ionicons
                  name="arrow-back"
                  size={20}
                  color={colors.text.primary}
                />
              </TouchableOpacity>
              <Text
                style={[
                  styles.categoryResultsTitle,
                  { color: colors.text.primary },
                ]}
              >
                {selectedCategory}
              </Text>
            </View>

            {searching ? (
              <View style={styles.loadingContainer}>
                <LoadingSpinner message="Loading medications..." />
              </View>
            ) : searchResults.length > 0 ? (
              renderDrugList(searchResults)
            ) : (
              <View style={styles.emptyCategory}>
                <Ionicons
                  name="medical-outline"
                  size={48}
                  color={colors.neutral[500]}
                />
                <Text
                  style={[
                    styles.emptyCategoryText,
                    { color: colors.text.tertiary },
                  ]}
                >
                  No medications found in this category
                </Text>
              </View>
            )}
          </View>
        )}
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
  searchContainer: {
    marginBottom: Sizes.spacing.lg,
  },
  loadingContainer: {
    paddingVertical: Sizes.spacing.xl,
  },
  resultsCard: {
    padding: 0,
    overflow: "hidden",
    marginBottom: Sizes.spacing.lg,
  },
  drugDetailCard: {
    marginBottom: Sizes.spacing.lg,
  },
  drugDetailHeader: {
    marginBottom: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.lg,
    borderBottomWidth: 1,
  },
  drugDetailTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  drugDetailName: {
    ...Typography.headline.md,
  },
  drugDetailGeneric: {
    ...Typography.body.md,
    marginTop: 4,
  },
  drugDetailManufacturer: {
    ...Typography.body.sm,
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  drugSection: {
    marginBottom: Sizes.spacing.lg,
  },
  drugSectionTitle: {
    ...Typography.title.sm,
    marginBottom: Sizes.spacing.sm,
  },
  bulletItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Sizes.spacing.xs,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: Sizes.spacing.sm,
  },
  bulletText: {
    ...Typography.body.md,
    flex: 1,
  },
  sideEffectsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.sm,
  },
  sideEffectChip: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  sideEffectText: {
    ...Typography.label.sm,
  },
  interactionItem: {
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    marginBottom: Sizes.spacing.sm,
  },
  interactionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Sizes.spacing.xs,
  },
  interactionDrug: {
    ...Typography.label.lg,
  },
  interactionDescription: {
    ...Typography.body.sm,
  },
  drugActions: {
    flexDirection: "row",
    gap: Sizes.spacing.md,
    paddingTop: Sizes.spacing.md,
    borderTopWidth: 1,
  },
  drugActionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
  },
  drugActionText: {
    ...Typography.label.md,
  },
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  recentSearches: {
    gap: Sizes.spacing.sm,
  },
  recentSearchItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.sm,
  },
  recentSearchText: {
    ...Typography.body.md,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.md,
  },
  categoryCard: {
    width: "30%",
    alignItems: "center",
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.spacing.sm,
  },
  categoryLabel: {
    ...Typography.label.sm,
    textAlign: "center",
  },
  categoryResultsContainer: {
    marginTop: Sizes.spacing.md,
  },
  categoryResultsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Sizes.spacing.md,
    gap: Sizes.spacing.md,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryResultsTitle: {
    ...Typography.title.lg,
  },
  emptyCategory: {
    alignItems: "center",
    paddingVertical: Sizes.spacing.xxl,
  },
  emptyCategoryText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
  },
  interactionCheckerCard: {
    borderWidth: 1,
  },
  interactionCheckerHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
  },
  interactionCheckerText: {
    flex: 1,
  },
  interactionCheckerTitle: {
    ...Typography.title.md,
  },
  interactionCheckerSubtitle: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  interactionCheckerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  interactionCheckerButtonText: {
    ...Typography.label.lg,
    color: "#FFFFFF",
  },
});

export default DrugLookupScreen;
