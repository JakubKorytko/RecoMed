import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type {
  DiscussionCategoryStyleMap,
  DiscussionHeaderProps,
} from './types';

function DiscussionHeader({
  category,
  isPinned,
  onReport,
}: DiscussionHeaderProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const categories = contentGroup('discussions.categories');

  const categoryColors: DiscussionCategoryStyleMap = {
    drugInteraction: {
      bg: withAlpha(colors.specializations.cardiology, 'medium'),
      text: colors.specializations.cardiology,
      label: categories.drugInteraction,
    },
    diagnosis: {
      bg: withAlpha(colors.specializations.neurology, 'medium'),
      text: colors.specializations.neurology,
      label: categories.diagnosis,
    },
    treatment: {
      bg: withAlpha(colors.specializations.oncology, 'medium'),
      text: colors.specializations.oncology,
      label: categories.treatment,
    },
    sideEffects: {
      bg: withAlpha(colors.specializations.emergency, 'medium'),
      text: colors.specializations.emergency,
      label: categories.sideEffects,
    },
    general: {
      bg: withAlpha(colors.primary[500], 'medium'),
      text: colors.primary[500],
      label: categories.general,
    },
  };

  const categoryStyle = categoryColors[category];

  return (
    <View style={styles.row}>
      <View style={[styles.categoryTag, { backgroundColor: categoryStyle.bg }]}>
        <Text style={[styles.categoryText, { color: categoryStyle.text }]}>
          {categoryStyle.label}
        </Text>
      </View>
      {isPinned && (
        <View
          style={[
            styles.pinnedBadge,
            { backgroundColor: withAlpha(colors.warning, 'soft') },
          ]}
        >
          <Ionicons name="pin" size={14} color={colors.warning} />
          <Text style={[styles.pinnedText, { color: colors.warning }]}>
            {content('discussions.pinned')}
          </Text>
        </View>
      )}
      <TouchableOpacity onPress={onReport}>
        <Ionicons name="flag-outline" size={18} color={colors.neutral[400]} />
      </TouchableOpacity>
    </View>
  );
}

export default DiscussionHeader;
