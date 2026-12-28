import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { DrugDetailProps } from './types';

function DrugDetail({ drug, onClose }: DrugDetailProps) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const drugDetail = contentGroup('drugLookup.drugDetail');
  const genericLine = [drug.genericName, drug.dosageForm]
    .filter(Boolean)
    .join(' - ');

  return (
    <Card style={styles.card}>
      <View
        style={[styles.header, { borderBottomColor: colors.border.default }]}
      >
        <View style={styles.titleRow}>
          <View>
            <Text style={[styles.name, { color: colors.text.primary }]}>
              {drug.name}
            </Text>
            {genericLine ? (
              <Text style={[styles.generic, { color: colors.text.secondary }]}>
                {genericLine}
              </Text>
            ) : null}
          </View>
          <Interactive onPress={onClose}>
            <Ionicons
              name="close-circle"
              size={28}
              color={colors.neutral[400]}
            />
          </Interactive>
        </View>
        {drug.manufacturer || drug.strength ? (
          <Text style={[styles.manufacturer, { color: colors.text.tertiary }]}>
            {[drug.manufacturer, drug.strength].filter(Boolean).join(', ')}
          </Text>
        ) : null}
      </View>

      <View style={styles.section}>
        <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
          {drugDetail.noLabelInformation}
        </Text>
      </View>
    </Card>
  );
}

export default DrugDetail;
