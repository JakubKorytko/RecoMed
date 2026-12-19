import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { FeatureItem } from '#app/About/FeaturesSection/types';

function FeaturesSection({ grid = false }: { grid?: boolean }) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const features = contentGroup('about.features');

  const featureItems: FeatureItem[] = [
    {
      icon: 'people' as const,
      color: colors.primary[500],
      ...features.physicianCommunity,
    },
    {
      icon: 'folder-open' as const,
      color: colors.secondary[500],
      ...features.caseSharing,
    },
    {
      icon: 'chatbubbles' as const,
      color: colors.info,
      ...features.expertDiscussions,
    },
    {
      icon: 'flask' as const,
      color: colors.warning,
      ...features.drugInformation,
    },
    {
      icon: 'sparkles' as const,
      color: colors.specializations.neurology,
      ...features.aiPoweredInsights,
    },
  ];

  if (shouldShowBoldStatements('hipaa')) {
    featureItems.push({
      icon: 'shield-checkmark' as const,
      color: colors.success,
      ...features.hipaaCompliant,
    });
  }

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {features.title}
      </Text>
      {grid ? (
        <View style={styles.grid}>
          {featureItems.map((item, index) => (
            <View
              key={index}
              style={[
                styles.tile,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              <View
                style={[
                  styles.icon,
                  { backgroundColor: withAlpha(item.color, 'medium') },
                ]}
              >
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.content}>
                <Text
                  style={[styles.itemTitle, { color: colors.text.primary }]}
                >
                  {item.title}
                </Text>
                <Text
                  style={[
                    styles.itemDescription,
                    { color: colors.text.secondary },
                  ]}
                >
                  {item.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <Card
          style={[
            styles.card,
            { backgroundColor: colors.background.secondary },
          ]}
        >
          {featureItems.map((item, index) => (
            <View key={index} style={styles.item}>
              <View
                style={[
                  styles.icon,
                  { backgroundColor: withAlpha(item.color, 'medium') },
                ]}
              >
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.content}>
                <Text
                  style={[styles.itemTitle, { color: colors.text.primary }]}
                >
                  {item.title}
                </Text>
                <Text
                  style={[
                    styles.itemDescription,
                    { color: colors.text.secondary },
                  ]}
                >
                  {item.description}
                </Text>
              </View>
            </View>
          ))}
        </Card>
      )}
    </View>
  );
}

export default FeaturesSection;
