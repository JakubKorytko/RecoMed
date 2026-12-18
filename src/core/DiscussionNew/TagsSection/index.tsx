import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { TagsSectionProps } from './types';

function TagsSection({
  tags,
  suggestions,
  customTag,
  maxTags,
  onToggleTag,
  onCustomTagChange,
  onAddCustomTag,
}: TagsSectionProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.section}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {content('common.tags')} ({content('discussions.new.maxTags')})
      </Text>
      <Text style={[styles.hint, { color: colors.text.tertiary }]}>
        {content('discussions.new.addTag')}
      </Text>
      <View style={styles.chipContainer}>
        {suggestions.map((tag) => (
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
            onPress={() => onToggleTag(tag)}
            disabled={tags.length >= maxTags && !tags.includes(tag)}
          >
            <Text
              style={[
                styles.chipText,
                { color: colors.text.secondary },
                tags.includes(tag) && { color: colors.text.primary },
                tags.length >= maxTags &&
                  !tags.includes(tag) && { color: colors.neutral[600] },
              ]}
            >
              #{tag}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.addTagRow}>
        <TextInput
          style={[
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
          onChangeText={onCustomTagChange}
          onSubmitEditing={onAddCustomTag}
          maxLength={30}
        />
        <TouchableOpacity
          style={[
            styles.addButton,
            { backgroundColor: colors.primary[500] },
            tags.length >= maxTags && { backgroundColor: colors.neutral[600] },
          ]}
          onPress={onAddCustomTag}
          disabled={tags.length >= maxTags}
        >
          <Ionicons
            name="add"
            size={24}
            color={tags.length >= maxTags ? colors.neutral[400] : '#FFFFFF'}
          />
        </TouchableOpacity>
      </View>

      {tags.length > 0 && (
        <View style={styles.selectedTags}>
          <Text
            style={[styles.selectedTagsLabel, { color: colors.text.tertiary }]}
          >
            {content('discussions.new.selectedTags')}{' '}
          </Text>
          {tags.map((tag) => (
            <TouchableOpacity
              key={tag}
              style={[
                styles.selectedTag,
                { backgroundColor: withAlpha(colors.primary[500], 'medium') },
              ]}
              onPress={() => onToggleTag(tag)}
            >
              <Text
                style={[styles.selectedTagText, { color: colors.primary[500] }]}
              >
                #{tag}
              </Text>
              <Ionicons name="close" size={14} color={colors.primary[500]} />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default TagsSection;
