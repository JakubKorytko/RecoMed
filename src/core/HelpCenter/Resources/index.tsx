import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { shouldShowMarketingResources } from '@src/utils/featureFlags';
import withAlpha from '@src/theme/withAlpha';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useAppRouter } from '@navigation';
import styles from './styles';

function Resources() {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const router = useAppRouter();
  const resources = contentGroup('helpCenter.resources');
  const showMarketing = shouldShowMarketingResources();

  const resourceItems = [
    ...(showMarketing
      ? [
          {
            icon: 'videocam-outline' as const,
            iconColor: colors.primary[500],
            title: resources.videoTutorials,
            subtitle: resources.videoTutorialsSubtitle,
            onPress: () => router.push('/support/about'),
          },
          {
            icon: 'newspaper-outline' as const,
            iconColor: colors.secondary[500],
            title: resources.blog,
            subtitle: resources.blogSubtitle,
            onPress: () => router.push('/support/help-center'),
          },
        ]
      : []),
    {
      icon: 'shield-outline' as const,
      iconColor: colors.success,
      title: resources.privacyPolicy,
      subtitle: resources.privacyPolicySubtitle,
      onPress: () => router.push('/settings/privacy-policy'),
    },
    {
      icon: 'document-text-outline' as const,
      iconColor: colors.warning,
      title: resources.termsOfService,
      subtitle: resources.termsOfServiceSubtitle,
      onPress: () => router.push('/settings/terms-of-service'),
    },
  ];

  return (
    <View style={styles.grid}>
      {resourceItems.map((item, index) => (
        <Interactive
          key={index}
          hoverStyle={{
            borderColor: colors.primary[500],
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          }}
          style={[
            styles.card,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
          onPress={item.onPress}
        >
          <Ionicons name={item.icon} size={28} color={item.iconColor} />
          <Text style={[styles.title, { color: colors.text.primary }]}>
            {item.title}
          </Text>
          <Text style={[styles.subtitle, { color: colors.text.tertiary }]}>
            {item.subtitle}
          </Text>
        </Interactive>
      ))}
    </View>
  );
}

export default Resources;
