import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
import withAlpha from '@src/theme/withAlpha';
import TermsSection from './TermsSection';
import styles from './styles';

function TermsOfServiceWide() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[styles.widePage, { backgroundColor: colors.background.primary }]}
    >
      <View style={styles.wideBody}>
        <View style={styles.wideLayout}>
          <View style={styles.wideSidebar}>
            <View style={styles.lastUpdated}>
              <Ionicons
                name="time-outline"
                size={16}
                color={colors.text.tertiary}
              />
              <Text
                style={[
                  styles.lastUpdatedText,
                  { color: colors.text.tertiary },
                ]}
              >
                {content('termsOfService.lastUpdated')}
              </Text>
            </View>

            <Card
              style={[
                styles.introCard,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              <Text style={[styles.introTitle, { color: colors.text.primary }]}>
                {content('termsOfService.welcome')}
              </Text>
              <Text
                style={[styles.introText, { color: colors.text.secondary }]}
              >
                {content('termsOfService.introduction')}
              </Text>
            </Card>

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
                <Text
                  style={[styles.warningTitle, { color: colors.text.primary }]}
                >
                  {content('termsOfService.warningTitle')}
                </Text>
              </View>
              <Text
                style={[styles.warningText, { color: colors.text.secondary }]}
              >
                {content('termsOfService.warningText')}
              </Text>
            </Card>

            <Card
              style={[
                styles.agreementCard,
                {
                  backgroundColor: withAlpha(colors.success, 'subtle'),
                  borderColor: withAlpha(colors.success, 'medium'),
                },
              ]}
            >
              <Ionicons
                name="checkmark-circle"
                size={32}
                color={colors.success}
              />
              <Text
                style={[styles.agreementText, { color: colors.text.secondary }]}
              >
                {content('termsOfService.agreement')}
              </Text>
            </Card>

            <View style={styles.contactSection}>
              <Text
                style={[styles.contactTitle, { color: colors.text.tertiary }]}
              >
                {content('termsOfService.questions')}
              </Text>
              <Text
                style={[styles.contactLink, { color: colors.primary[500] }]}
              >
                {values.email.support}
              </Text>
            </View>
          </View>

          <ScrollView
            style={styles.wideMainScroll}
            contentContainerStyle={styles.wideMainScrollContent}
          >
            <View style={styles.wideMain}>
              <Card
                style={[
                  styles.termsCard,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <TermsSection
                  number="1"
                  title={content('termsOfService.sectionTitles.eligibility')}
                  content={content('termsOfService.toUseRecoMed')}
                />
                <TermsSection
                  number="2"
                  title={content(
                    'termsOfService.sectionTitles.accountResponsibilities',
                  )}
                  content={content('termsOfService.accountResponsibilities')}
                />
                <TermsSection
                  number="3"
                  title={content(
                    'termsOfService.sectionTitles.professionalConduct',
                  )}
                  content={content('termsOfService.professionalConduct')}
                />
                <TermsSection
                  number="4"
                  title={content(
                    'termsOfService.sectionTitles.patientPrivacyAndHIPAA',
                  )}
                  content={content('termsOfService.patientPrivacyAndHIPAA')}
                />
                <TermsSection
                  number="5"
                  title={content(
                    'termsOfService.sectionTitles.contentGuidelines',
                  )}
                  content={content('termsOfService.contentGuidelines')}
                />
                <TermsSection
                  number="6"
                  title={content(
                    'termsOfService.sectionTitles.intellectualProperty',
                  )}
                  content={content('termsOfService.intellectualProperty')}
                />
                <TermsSection
                  number="7"
                  title={content(
                    'termsOfService.sectionTitles.limitationOfLiability',
                  )}
                  content={content('termsOfService.limitationOfLiability')}
                />
                <TermsSection
                  number="8"
                  title={content('termsOfService.sectionTitles.termination')}
                  content={content('termsOfService.termination')}
                />
                <TermsSection
                  number="9"
                  title={content('termsOfService.sectionTitles.changesToTerms')}
                  content={content('termsOfService.changesToTerms')}
                />
              </Card>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
}

export default TermsOfServiceWide;
