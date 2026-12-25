import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { SocialLinksProps } from './types';

function SocialLinks({ onSocialLink }: SocialLinksProps) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const social = contentGroup('about.social');

  const socialItems = [
    {
      platform: 'github',
      icon: 'logo-github' as const,
      color: colors.text.primary,
      label: social.github,
    },
    {
      platform: 'linkedin',
      icon: 'logo-linkedin' as const,
      color: '#0A66C2',
      label: social.linkedin,
    },
    {
      platform: 'website',
      icon: 'globe-outline' as const,
      color: colors.primary[500],
      label: social.website,
    },
  ];

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {social.title}
      </Text>
      <View style={styles.links}>
        {socialItems.map((item) => (
          <TouchableOpacity
            key={item.platform}
            style={[
              styles.button,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
            onPress={() => onSocialLink(item.platform)}
          >
            <Ionicons name={item.icon} size={24} color={item.color} />
            <Text style={[styles.text, { color: colors.text.secondary }]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default SocialLinks;
