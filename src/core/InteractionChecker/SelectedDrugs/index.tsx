import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import SectionTitle from '@components/SectionTitle';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type SelectedDrug = {
  id: string;
  name: string;
  genericName: string;
};

type SelectedDrugsProps = {
  drugs: SelectedDrug[];
  onRemove: (id: string) => void;
};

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
                backgroundColor: colors.primary[500] + '15',
                borderColor: colors.primary[500] + '30',
              },
            ]}
          >
            <Ionicons name="medical" size={16} color={colors.primary[500]} />
            <Text style={[styles.name, { color: colors.primary[500] }]}>
              {drug.name}
            </Text>
            <TouchableOpacity onPress={() => onRemove(drug.id)}>
              <Ionicons name="close" size={18} color={colors.text.tertiary} />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

export default SelectedDrugs;
