import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { SelectedDrugsProps } from './types';

function SelectedDrugs({ drugs, onRemove }: SelectedDrugsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  if (drugs.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <SectionTitle
        title={content(
          'interactionChecker.selectedMedications',
          drugs.length,
          5,
        )}
      />
      <View style={styles.drugs}>
        {drugs.map((drug) => (
          <View
            key={drug.id}
            style={[
              styles.chip,
              {
                backgroundColor: withAlpha(colors.primary[500], 'soft'),
                borderColor: withAlpha(colors.primary[500], 'strong'),
              },
            ]}
          >
            <Ionicons
              name="medical"
              size={16}
              color={colors.primary[500]}
              style={styles.chipIcon}
            />
            <Text
              style={[styles.name, { color: colors.primary[500] }]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {drug.name}
            </Text>
            <TouchableOpacity
              onPress={() => onRemove(drug.id)}
              style={styles.removeButton}
              accessibilityLabel={content(
                'interactionChecker.removeMedication',
              )}
              hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
            >
              <Ionicons name="close" size={18} color={colors.text.tertiary} />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

export default SelectedDrugs;
