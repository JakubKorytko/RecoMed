import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

interface PolicySectionProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  content: string;
  color?: string;
}

function PolicySection({ icon, title, content, color }: PolicySectionProps) {
  const { colors } = useTheme();
  const iconColor = color ?? colors.primary[500];

  return (
    <Card
      style={[
        styles.policyCard,
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <View style={styles.policyHeader}>
        <View
          style={[styles.policyIcon, { backgroundColor: iconColor + '20' }]}
        >
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
        <Text style={[styles.policyTitle, { color: colors.text.primary }]}>
          {title}
        </Text>
      </View>
      <Text style={[styles.policyContent, { color: colors.text.secondary }]}>
        {content}
      </Text>
    </Card>
  );
}

export default PolicySection;
