import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type DiscussionHeaderProps = {
  category: string;
  isPinned: boolean;
};

function DiscussionHeader({ category, isPinned }: DiscussionHeaderProps) {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const categories = contentGroup('discussions.categories');

  const categoryColors: Record<
    string,
    { bg: string; text: string; label: string }
  > = {
    drug_interaction: {
      bg: colors.specializations.cardiology + '20',
      text: colors.specializations.cardiology,
      label: categories.drug_interaction,
    },
    diagnosis: {
      bg: colors.specializations.neurology + '20',
      text: colors.specializations.neurology,
      label: categories.diagnosis,
    },
    treatment: {
      bg: colors.specializations.oncology + '20',
      text: colors.specializations.oncology,
      label: categories.treatment,
    },
    side_effects: {
      bg: colors.specializations.emergency + '20',
      text: colors.specializations.emergency,
      label: categories.side_effects,
    },
    general: {
      bg: colors.primary[500] + '20',
      text: colors.primary[500],
      label: categories.general,
    },
  };

  const categoryStyle = categoryColors[category] || categoryColors.general;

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
            { backgroundColor: colors.warning + '15' },
          ]}
        >
          <Ionicons name="pin" size={14} color={colors.warning} />
          <Text style={[styles.pinnedText, { color: colors.warning }]}>
            {content('discussions.pinned')}
          </Text>
        </View>
      )}
    </View>
  );
}

export default DiscussionHeader;
