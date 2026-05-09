import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import styles from './styles';

function HeroSection() {
  const { contentGroup } = useContent();
  const hero = contentGroup('about.hero');

  return (
    <View style={styles.section}>
      <LinearGradient
        colors={['#0F766E', '#0D9488', '#14B8A6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.logoContainer}>
          <Ionicons name="medical" size={48} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>{values.appName}</Text>
        <Text style={styles.subtitle}>{hero.subtitle}</Text>
        <View style={styles.versionBadge}>
          <Text style={styles.versionText}>{hero.version}</Text>
        </View>
      </LinearGradient>
    </View>
  );
}

export default HeroSection;
