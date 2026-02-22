import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Header from '@components/Header';
import Button from '@components/Button';
import Card from '@components/Card';
import type { APITypes } from '@api';

function NewDiscussionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();

  const tagSuggestions = contentGroup('discussions.new.tagSuggestions');
  const TAG_SUGGESTIONS = Object.values(tagSuggestions);
  const tips = contentGroup('discussions.new.tips');

  const [title, setTitle] = useState('');
  const [contentText, setContentText] = useState('');
  const [category, setCategory] =
    useState<APITypes.Discussions.DiscussionCategory | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const categoryLabels = contentGroup('discussions.categories');

  // Build categories with dynamic colors
  const CATEGORIES: {
    key: APITypes.Discussions.DiscussionCategory;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    colorKey: string;
    color: string;
  }[] = [
    {
      key: 'drugInteraction',
      label: categoryLabels.drugInteraction,
      icon: 'flask-outline',
      colorKey: 'cardiology',
      color: colors.specializations.cardiology,
    },
    {
      key: 'diagnosis',
      label: categoryLabels.diagnosis,
      icon: 'search-outline',
      colorKey: 'neurology',
      color: colors.specializations.neurology,
    },
    {
      key: 'treatment',
      label: categoryLabels.treatment,
      icon: 'medkit-outline',
      colorKey: 'oncology',
      color: colors.specializations.oncology,
    },
    {
      key: 'sideEffects',
      label: categoryLabels.sideEffects,
      icon: 'warning-outline',
      colorKey: 'emergency',
      color: colors.specializations.emergency,
    },
    {
      key: 'general',
      label: categoryLabels.general,
      icon: 'chatbubbles-outline',
      colorKey: 'primary',
      color: colors.primary[500],
    },
  ];

  const toggleTag = (tag: string) => {
    setTags((prev) => {
      if (prev.includes(tag)) {
        return prev.filter((t) => t !== tag);
      }
      if (prev.length < 5) {
        return [...prev, tag];
      }
      return prev;
    });
  };

  const addCustomTag = () => {
    const tag = customTag.trim().toLowerCase().replace(/\s+/g, '-');
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags((prev) => [...prev, tag]);
      setCustomTag('');
    }
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert(
        content('common.missingInformation'),
        content('discussions.new.enterTitle'),
      );
      return;
    }
    if (!contentText.trim()) {
      Alert.alert(
        content('common.missingInformation'),
        content('discussions.new.enterContent'),
      );
      return;
    }
    if (!category) {
      Alert.alert(
        content('common.missingInformation'),
        content('discussions.new.selectCategoryRequired'),
      );
      return;
    }

    setSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    Alert.alert(
      content('discussions.new.discussionStarted'),
      content('discussions.new.discussionPosted'),
      [
        {
          text: content('common.ok'),
          onPress: () => router.back(),
        },
      ],
    );

    setSubmitting(false);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={content('discussions.new.title')}
        showBack
        onBack={() => router.back()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text.primary }]}>
            {content('common.category')} *
          </Text>
          <Text style={[styles.hint, { color: colors.text.tertiary }]}>
            {content('discussions.new.selectCategory')}
          </Text>
          <View style={styles.categoriesGrid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.key}
                style={[
                  styles.categoryCard,
                  {
                    backgroundColor: colors.background.secondary,
                    borderColor: colors.border.default,
                  },
                  category === cat.key && {
                    borderColor: cat.color,
                    borderWidth: 2,
                  },
                ]}
                onPress={() => setCategory(cat.key)}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    { backgroundColor: cat.color + '20' },
                  ]}
                >
                  <Ionicons name={cat.icon} size={24} color={cat.color} />
                </View>
                <Text
                  style={[
                    styles.categoryLabel,
                    { color: colors.text.secondary },
                    category === cat.key && { color: cat.color },
                  ]}
                >
                  {cat.label}
                </Text>
                {category === cat.key && (
                  <View
                    style={[
                      styles.categoryCheck,
                      { backgroundColor: cat.color },
                    ]}
                  >
                    <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Title */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text.primary }]}>
            {content('discussions.new.titleLabel')} *
          </Text>
          <Text style={[styles.hint, { color: colors.text.tertiary }]}>
            {content('discussions.new.titleHint')}
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
                color: colors.text.primary,
              },
            ]}
            placeholder={content('discussions.new.titlePlaceholder')}
            placeholderTextColor={colors.neutral[500]}
            value={title}
            onChangeText={setTitle}
            maxLength={200}
          />
          <Text style={[styles.charCount, { color: colors.text.tertiary }]}>
            {title.length}/200
          </Text>
        </View>

        {/* Content */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text.primary }]}>
            {content('discussions.new.discussionContent')} *
          </Text>
          <Text style={[styles.hint, { color: colors.text.tertiary }]}>
            {content('discussions.new.contentHint')}
          </Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
                color: colors.text.primary,
              },
            ]}
            placeholder={content('discussions.new.contentPlaceholder')}
            placeholderTextColor={colors.neutral[500]}
            value={contentText}
            onChangeText={setContentText}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
        </View>

        {/* Formatting Tips */}
        <Card
          style={[
            styles.tipsCard,
            {
              backgroundColor: colors.warning + '10',
              borderColor: colors.warning + '30',
            },
          ]}
        >
          <View style={styles.tipsHeader}>
            <Ionicons name="bulb-outline" size={20} color={colors.warning} />
            <Text style={[styles.tipsTitle, { color: colors.warning }]}>
              {content('discussions.new.tipsTitle')}
            </Text>
          </View>
          <View style={styles.tipsList}>
            <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
              • {tips.beSpecific}
            </Text>
            <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
              • {tips.referenceStudies}
            </Text>
            <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
              • {tips.askQuestions}
            </Text>
            <Text style={[styles.tipItem, { color: colors.text.secondary }]}>
              • {tips.shareExperience}
            </Text>
          </View>
        </Card>

        {/* Tags */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text.primary }]}>
            {content('common.tags')} ({content('discussions.new.maxTags')})
          </Text>
          <Text style={[styles.hint, { color: colors.text.tertiary }]}>
            {content('discussions.new.addTag')}
          </Text>
          <View style={styles.chipContainer}>
            {TAG_SUGGESTIONS.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[
                  styles.chip,
                  {
                    backgroundColor: colors.background.secondary,
                    borderColor: colors.border.default,
                  },
                  tags.includes(tag) && {
                    backgroundColor: colors.primary[500],
                    borderColor: colors.primary[500],
                  },
                ]}
                onPress={() => toggleTag(tag)}
                disabled={tags.length >= 5 && !tags.includes(tag)}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: colors.text.secondary },
                    tags.includes(tag) && { color: colors.text.primary },
                    tags.length >= 5 &&
                      !tags.includes(tag) && { color: colors.neutral[600] },
                  ]}
                >
                  #{tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Custom Tag */}
          <View style={styles.addTagRow}>
            <TextInput
              style={[
                styles.input,
                styles.addTagInput,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                  color: colors.text.primary,
                },
              ]}
              placeholder={content('discussions.new.addTag')}
              placeholderTextColor={colors.neutral[500]}
              value={customTag}
              onChangeText={setCustomTag}
              onSubmitEditing={addCustomTag}
              maxLength={30}
            />
            <TouchableOpacity
              style={[
                styles.addButton,
                { backgroundColor: colors.primary[500] },
                tags.length >= 5 && { backgroundColor: colors.neutral[600] },
              ]}
              onPress={addCustomTag}
              disabled={tags.length >= 5}
            >
              <Ionicons
                name="add"
                size={24}
                color={tags.length >= 5 ? colors.neutral[400] : '#FFFFFF'}
              />
            </TouchableOpacity>
          </View>

          {/* Selected Tags */}
          {tags.length > 0 && (
            <View style={styles.selectedTags}>
              <Text
                style={[
                  styles.selectedTagsLabel,
                  { color: colors.text.tertiary },
                ]}
              >
                {content('discussions.new.selectedTags')}{' '}
              </Text>
              {tags.map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.selectedTag,
                    { backgroundColor: colors.primary[500] + '20' },
                  ]}
                  onPress={() => toggleTag(tag)}
                >
                  <Text
                    style={[
                      styles.selectedTagText,
                      { color: colors.primary[500] },
                    ]}
                  >
                    #{tag}
                  </Text>
                  <Ionicons
                    name="close"
                    size={14}
                    color={colors.primary[500]}
                  />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Guidelines */}
        <Card
          style={[
            styles.guidelinesCard,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          <Text
            style={[styles.guidelinesTitle, { color: colors.text.primary }]}
          >
            {content('discussions.new.communityGuidelines')}
          </Text>
          <Text
            style={[styles.guidelinesText, { color: colors.text.tertiary }]}
          >
            {content('discussions.new.guidelinesText')}
          </Text>
        </Card>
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
          title={
            submitting ? content('common.submitting') : content('common.submit')
          }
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
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
  },
  section: {
    marginBottom: Sizes.spacing.xl,
  },
  label: {
    ...Typography.label.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.xs,
  },
  hint: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.md,
  },
  input: {
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.default,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    ...Typography.body.md,
    color: Colors.text.primary,
  },
  textArea: {
    minHeight: 160,
    textAlignVertical: 'top',
  },
  charCount: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    textAlign: 'right',
    marginTop: Sizes.spacing.xs,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.md,
  },
  categoryCard: {
    width: '47%',
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    backgroundColor: Colors.background.secondary,
    borderWidth: 2,
    borderColor: Colors.border.default,
    alignItems: 'center',
    position: 'relative',
  },
  categoryCardActive: {
    backgroundColor: Colors.background.tertiary,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.sm,
  },
  categoryLabel: {
    ...Typography.label.md,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  categoryCheck: {
    position: 'absolute',
    top: Sizes.spacing.sm,
    right: Sizes.spacing.sm,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipsCard: {
    marginBottom: Sizes.spacing.xl,
    backgroundColor: Colors.warning + '10',
    borderColor: Colors.warning + '30',
    borderWidth: 1,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  tipsTitle: {
    ...Typography.title.sm,
    color: Colors.warning,
  },
  tipsList: {
    gap: Sizes.spacing.xs,
  },
  tipItem: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.sm,
  },
  chip: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  chipActive: {
    backgroundColor: Colors.primary[500],
    borderColor: Colors.primary[500],
  },
  chipText: {
    ...Typography.label.md,
    color: Colors.text.secondary,
  },
  chipTextActive: {
    color: Colors.text.primary,
  },
  chipTextDisabled: {
    color: Colors.neutral[600],
  },
  addTagRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  addTagInput: {
    flex: 1,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: Sizes.borderRadius.md,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: Colors.neutral[700],
  },
  selectedTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: Sizes.spacing.md,
    gap: Sizes.spacing.sm,
  },
  selectedTagsLabel: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  selectedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
    backgroundColor: Colors.primary[900],
  },
  selectedTagText: {
    ...Typography.label.sm,
    color: Colors.primary[300],
  },
  guidelinesCard: {
    backgroundColor: Colors.background.secondary,
  },
  guidelinesTitle: {
    ...Typography.label.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.xs,
  },
  guidelinesText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    lineHeight: 18,
  },
  footer: {
    padding: Sizes.spacing.lg,
    backgroundColor: Colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.default,
  },
});

export default NewDiscussionScreen;
