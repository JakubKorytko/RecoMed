import React from 'react';
import { Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import values from '@src/values';
import Logo from '@components/Logo';
import styles from './styles';

function HeroSection() {
  const { contentGroup } = useContent();
  const { colors } = useTheme();
  const hero = contentGroup('about.hero');

  return (
    <View style={styles.section}>
      <LinearGradient
        colors={[
          withAlpha(colors.primary[500], 'soft'),
          colors.background.secondary,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, { borderColor: colors.border.default }]}
      >
        <View style={styles.logoContainer}>
          <Logo size={64} />
        </View>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {values.appName}
        </Text>
        <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
          {hero.subtitle}
        </Text>
        <View
          style={[styles.versionBadge, { borderColor: colors.border.default }]}
        >
          <Text style={[styles.versionText, { color: colors.text.tertiary }]}>
            {hero.version}
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}

export default HeroSection;
