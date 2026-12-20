import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
import styles from './styles';

function LastUpdated() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.lastUpdated}>
      <Ionicons name="time-outline" size={16} color={colors.text.tertiary} />
      <Text style={[styles.lastUpdatedText, { color: colors.text.tertiary }]}>
        {content('privacyAndPolicy.lastUpdated')}
      </Text>
    </View>
  );
}

function Intro() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={[
        styles.introCard,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <Text style={[styles.introText, { color: colors.text.secondary }]}>
        {content('privacyAndPolicy.introduction')}
      </Text>
    </Card>
  );
}

function ContactCard() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={[
        styles.contactCard,
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <View style={styles.contactHeader}>
        <Ionicons name="mail-outline" size={24} color={colors.primary[500]} />
        <Text style={[styles.contactTitle, { color: colors.text.primary }]}>
          {content('privacyAndPolicy.contactTitle')}
        </Text>
      </View>
      <Text style={[styles.contactText, { color: colors.text.secondary }]}>
        {content('privacyAndPolicy.contactText')}
      </Text>
      <View style={styles.contactInfo}>
        <Text style={[styles.contactLink, { color: colors.primary[500] }]}>
          {values.email.support}
        </Text>
        <Text style={[styles.contactAddress, { color: colors.text.tertiary }]}>
          {content('privacyAndPolicy.contactAddress')}
        </Text>
      </View>
    </Card>
  );
}

export { ContactCard, Intro, LastUpdated };
