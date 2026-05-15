import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useAppRouter } from '@navigation';
import styles from './styles';

function LegalLinks() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const legal = contentGroup('about.legal');

  const legalItems = [
    {
      icon: 'document-text-outline' as const,
      label: legal.termsOfService,
      onPress: () => router.push('/settings/terms-of-service'),
    },
    {
      icon: 'shield-outline' as const,
      label: legal.privacyPolicy,
      onPress: () => router.push('/settings/privacy-policy'),
    },
    {
      icon: 'document-outline' as const,
      label: legal.openSourceLicenses,
      onPress: () => router.push('/support/about'),
    },
  ];

  return (
    <Card
      style={[styles.card, { backgroundColor: colors.background.secondary }]}
    >
      {legalItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.link,
            {
              borderBottomColor: colors.border.default,
              borderBottomWidth: index === legalItems.length - 1 ? 0 : 1,
            },
          ]}
          onPress={item.onPress}
        >
          <Ionicons name={item.icon} size={20} color={colors.text.secondary} />
          <Text style={[styles.linkText, { color: colors.text.secondary }]}>
            {item.label}
          </Text>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.neutral[500]}
          />
        </TouchableOpacity>
      ))}
    </Card>
  );
}

export default LegalLinks;
