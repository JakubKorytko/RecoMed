import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';

function LastUpdated() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.lastUpdated}>
      <Ionicons name="time-outline" size={16} color={colors.text.tertiary} />
      <Text style={[styles.lastUpdatedText, { color: colors.text.tertiary }]}>
        {content('termsOfService.lastUpdated')}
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
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <Text style={[styles.introTitle, { color: colors.text.primary }]}>
        {content('termsOfService.welcome')}
      </Text>
      <Text style={[styles.introText, { color: colors.text.secondary }]}>
        {content('termsOfService.introduction')}
      </Text>
    </Card>
  );
}

function Notice() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={[
        styles.warningCard,
        {
          backgroundColor: withAlpha(colors.warning, 'subtle'),
          borderColor: withAlpha(colors.warning, 'medium'),
        },
      ]}
    >
      <View style={styles.warningHeader}>
        <Ionicons name="warning" size={20} color={colors.warning} />
        <Text style={[styles.warningTitle, { color: colors.text.primary }]}>
          {content('termsOfService.warningTitle')}
        </Text>
      </View>
      <Text style={[styles.warningText, { color: colors.text.secondary }]}>
        {content('termsOfService.warningText')}
      </Text>
    </Card>
  );
}

function Agreement() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={[
        styles.agreementCard,
        {
          backgroundColor: withAlpha(colors.success, 'subtle'),
          borderColor: withAlpha(colors.success, 'medium'),
        },
      ]}
    >
      <Ionicons name="checkmark-circle" size={28} color={colors.success} />
      <Text style={[styles.agreementText, { color: colors.text.secondary }]}>
        {content('termsOfService.agreement')}
      </Text>
    </Card>
  );
}

function Contact() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.contactSection}>
      <Text style={[styles.contactTitle, { color: colors.text.tertiary }]}>
        {content('termsOfService.questions')}
      </Text>
      <Text style={[styles.contactLink, { color: colors.primary[500] }]}>
        {values.email.support}
      </Text>
    </View>
  );
}

export { Agreement, Contact, Intro, LastUpdated, Notice };
