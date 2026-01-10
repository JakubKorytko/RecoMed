import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Badge from '@components/Badge';
import Card from '@components/Card';
import StarRating from '@components/StarRating';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { DrugInfo } from '@src/types/drug';

type DrugDetailProps = {
  drug: DrugInfo;
  onClose: () => void;
  onPrescribingInfo: (drug: DrugInfo) => void;
  onShare: (drug: DrugInfo) => void;
};

function DrugDetail({
  drug,
  onClose,
  onPrescribingInfo,
  onShare,
}: DrugDetailProps) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const drugDetail = contentGroup('drugLookup.drugDetail');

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
            <Text style={[styles.generic, { color: colors.text.secondary }]}>
              {drug.genericName} • {drug.dosageForm}
            </Text>
          </View>
          <TouchableOpacity onPress={onClose}>
            <Ionicons
              name="close-circle"
              size={28}
              color={colors.neutral[400]}
            />
          </TouchableOpacity>
        </View>
        <Text style={[styles.manufacturer, { color: colors.text.tertiary }]}>
          {drug.manufacturer}
        </Text>
        <StarRating
          rating={drug.averageRating}
          showText
          reviewCount={drug.reviewCount}
        />
      </View>

      {/* Indications */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {drugDetail.indications}
        </Text>
        {drug.indications.map((indication, index) => (
          <View key={index} style={styles.bulletItem}>
            <View
              style={[
                styles.bulletDot,
                { backgroundColor: colors.primary[500] },
              ]}
            />
            <Text style={[styles.bulletText, { color: colors.text.secondary }]}>
              {indication}
            </Text>
          </View>
        ))}
      </View>

      {/* Contraindications */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.error }]}>
          {drugDetail.contraindications}
        </Text>
        {drug.contraindications.map((contra, index) => (
          <View key={index} style={styles.bulletItem}>
            <View
              style={[styles.bulletDot, { backgroundColor: colors.error }]}
            />
            <Text style={[styles.bulletText, { color: colors.text.secondary }]}>
              {contra}
            </Text>
          </View>
        ))}
      </View>

      {/* Side Effects */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.warning }]}>
          {drugDetail.commonSideEffects}
        </Text>
        <View style={styles.sideEffectsGrid}>
          {drug.sideEffects.map((effect, index) => (
            <View
              key={index}
              style={[
                styles.sideEffectChip,
                { backgroundColor: colors.warning + '15' },
              ]}
            >
              <Text style={[styles.sideEffectText, { color: colors.warning }]}>
                {effect}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Interactions */}
      {drug.interactions.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            {drugDetail.drugInteractions}
          </Text>
          {drug.interactions.map((interaction) => (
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
                  variant={(() => {
                    if (interaction.severity === 'severe') return 'error';
                    if (interaction.severity === 'moderate') return 'warning';
                    return 'neutral';
                  })()}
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
      <View style={[styles.actions, { borderTopColor: colors.border.default }]}>
        <TouchableOpacity
          style={[styles.actionButton, { borderColor: colors.primary[500] }]}
          onPress={() => onPrescribingInfo(drug)}
        >
          <Ionicons
            name="document-text-outline"
            size={20}
            color={colors.primary[500]}
          />
          <Text style={[styles.actionText, { color: colors.primary[500] }]}>
            {drugDetail.fullPrescribingInfo}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, { borderColor: colors.primary[500] }]}
          onPress={() => onShare(drug)}
        >
          <Ionicons
            name="share-outline"
            size={20}
            color={colors.primary[500]}
          />
          <Text style={[styles.actionText, { color: colors.primary[500] }]}>
            {drugDetail.share}
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

export default DrugDetail;
