import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@src/theme/colors';
import { useTheme } from '@src/context/ThemeContext';
import Header from '@components/Header';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import values from '@src/values';
import type { ThemeColors } from '@src/theme/colors';

interface TermsSectionProps {
  number: string;
  title: string;
  content: string;
  colors: ThemeColors;
}

const TermsSection = ({
  number,
  title,
  content,
  colors,
}: TermsSectionProps) => (
  <View style={styles.termsSection}>
    <View style={styles.termsTitleRow}>
      <View
        style={[styles.termsNumber, { backgroundColor: colors.primary[500] }]}
      >
        <Text style={styles.termsNumberText}>{number}</Text>
      </View>
      <Text style={[styles.termsTitle, { color: colors.text.primary }]}>
        {title}
      </Text>
    </View>
    <Text style={[styles.termsContent, { color: colors.text.secondary }]}>
      {content}
    </Text>
  </View>
);

function TermsOfServiceScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('termsOfService.title')}
        showBack
        onBack={() => router.back()}
      />

      {isWide ? (
        <View
          style={[
            styles.widePage,
            { backgroundColor: colors.background.primary },
          ]}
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
                  <Text
                    style={[styles.introTitle, { color: colors.text.primary }]}
                  >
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
                      backgroundColor: colors.warning + '10',
                      borderColor: colors.warning + '30',
                    },
                  ]}
                >
                  <View style={styles.warningHeader}>
                    <Ionicons name="warning" size={20} color={colors.warning} />
                    <Text
                      style={[styles.warningTitle, { color: colors.warning }]}
                    >
                      {content('termsOfService.warningTitle')}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.warningText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {content('termsOfService.warningText')}
                  </Text>
                </Card>

                <Card
                  style={[
                    styles.agreementCard,
                    {
                      backgroundColor: colors.success + '10',
                      borderColor: colors.success + '30',
                    },
                  ]}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={32}
                    color={colors.success}
                  />
                  <Text
                    style={[
                      styles.agreementText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {content('termsOfService.agreement')}
                  </Text>
                </Card>

                <View style={styles.contactSection}>
                  <Text
                    style={[
                      styles.contactTitle,
                      { color: colors.text.tertiary },
                    ]}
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
                showsVerticalScrollIndicator={false}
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
                      title={content(
                        'termsOfService.sectionTitles.eligibility',
                      )}
                      colors={colors}
                      content={content('termsOfService.toUseRecoMed')}
                    />

                    <TermsSection
                      number="2"
                      title={content(
                        'termsOfService.sectionTitles.accountResponsibilities',
                      )}
                      colors={colors}
                      content={content(
                        'termsOfService.accountResponsibilities',
                      )}
                    />

                    <TermsSection
                      number="3"
                      title={content(
                        'termsOfService.sectionTitles.professionalConduct',
                      )}
                      colors={colors}
                      content={content('termsOfService.professionalConduct')}
                    />

                    <TermsSection
                      number="4"
                      title={content(
                        'termsOfService.sectionTitles.patientPrivacyAndHIPAA',
                      )}
                      colors={colors}
                      content={content('termsOfService.patientPrivacyAndHIPAA')}
                    />

                    <TermsSection
                      number="5"
                      title={content(
                        'termsOfService.sectionTitles.contentGuidelines',
                      )}
                      colors={colors}
                      content={content('termsOfService.contentGuidelines')}
                    />

                    <TermsSection
                      number="6"
                      title={content(
                        'termsOfService.sectionTitles.intellectualProperty',
                      )}
                      colors={colors}
                      content={content('termsOfService.intellectualProperty')}
                    />

                    <TermsSection
                      number="7"
                      title={content(
                        'termsOfService.sectionTitles.limitationOfLiability',
                      )}
                      colors={colors}
                      content={content('termsOfService.limitationOfLiability')}
                    />

                    <TermsSection
                      number="8"
                      title={content(
                        'termsOfService.sectionTitles.termination',
                      )}
                      colors={colors}
                      content={content('termsOfService.termination')}
                    />

                    <TermsSection
                      number="9"
                      title={content(
                        'termsOfService.sectionTitles.changesToTerms',
                      )}
                      colors={colors}
                      content={content('termsOfService.changesToTerms')}
                    />
                  </Card>
                </View>
              </ScrollView>
            </View>
          </View>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <>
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
                  backgroundColor: colors.warning + '10',
                  borderColor: colors.warning + '30',
                },
              ]}
            >
              <View style={styles.warningHeader}>
                <Ionicons name="warning" size={20} color={colors.warning} />
                <Text style={[styles.warningTitle, { color: colors.warning }]}>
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
                styles.termsCard,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              <TermsSection
                number="1"
                title={content('termsOfService.sectionTitles.eligibility')}
                colors={colors}
                content={content('termsOfService.toUseRecoMed')}
              />

              <TermsSection
                number="2"
                title={content(
                  'termsOfService.sectionTitles.accountResponsibilities',
                )}
                colors={colors}
                content={content('termsOfService.accountResponsibilities')}
              />

              <TermsSection
                number="3"
                title={content(
                  'termsOfService.sectionTitles.professionalConduct',
                )}
                colors={colors}
                content={content('termsOfService.professionalConduct')}
              />

              <TermsSection
                number="4"
                title={content(
                  'termsOfService.sectionTitles.patientPrivacyAndHIPAA',
                )}
                colors={colors}
                content={content('termsOfService.patientPrivacyAndHIPAA')}
              />

              <TermsSection
                number="5"
                title={content(
                  'termsOfService.sectionTitles.contentGuidelines',
                )}
                colors={colors}
                content={content('termsOfService.contentGuidelines')}
              />

              <TermsSection
                number="6"
                title={content(
                  'termsOfService.sectionTitles.intellectualProperty',
                )}
                colors={colors}
                content={content('termsOfService.intellectualProperty')}
              />

              <TermsSection
                number="7"
                title={content(
                  'termsOfService.sectionTitles.limitationOfLiability',
                )}
                colors={colors}
                content={content('termsOfService.limitationOfLiability')}
              />

              <TermsSection
                number="8"
                title={content('termsOfService.sectionTitles.termination')}
                colors={colors}
                content={content('termsOfService.termination')}
              />

              <TermsSection
                number="9"
                title={content('termsOfService.sectionTitles.changesToTerms')}
                colors={colors}
                content={content('termsOfService.changesToTerms')}
              />
            </Card>

            <Card
              style={[
                styles.agreementCard,
                {
                  backgroundColor: colors.success + '10',
                  borderColor: colors.success + '30',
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
          </>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  widePage: {
    flex: 1,
  },
  wideBody: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.lg,
    flex: 1,
  },
  wideLayout: {
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    alignItems: 'stretch',
    flex: 1,
    minHeight: 0,
  },
  wideSidebar: {
    flexBasis: 360,
    flexShrink: 0,
    flexGrow: 0,
    gap: Sizes.spacing.lg,
    alignSelf: 'flex-start',
  },
  wideMainScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  wideMainScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  wideMain: {
    flex: 1,
    minWidth: 0,
    maxWidth: 920,
  },
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.lg,
  },
  lastUpdatedText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  introCard: {
    marginBottom: Sizes.spacing.md,
  },
  introTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.sm,
  },
  introText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  warningCard: {
    marginBottom: Sizes.spacing.lg,
    backgroundColor: Colors.warning + '10',
    borderColor: Colors.warning + '30',
    borderWidth: 1,
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  warningTitle: {
    ...Typography.title.sm,
    color: Colors.warning,
  },
  warningText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
  termsCard: {
    marginBottom: Sizes.spacing.lg,
  },
  termsSection: {
    marginBottom: Sizes.spacing.xl,
  },
  termsTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  termsNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  termsNumberText: {
    ...Typography.label.md,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  termsTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    flex: 1,
  },
  termsContent: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
    marginLeft: 40,
  },
  agreementCard: {
    alignItems: 'center',
    backgroundColor: Colors.success + '10',
    borderColor: Colors.success + '30',
    borderWidth: 1,
  },
  agreementText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Sizes.spacing.md,
    lineHeight: 22,
  },
  contactSection: {
    alignItems: 'center',
    marginTop: Sizes.spacing.lg,
  },
  contactTitle: {
    ...Typography.body.md,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.xs,
  },
  contactLink: {
    ...Typography.label.lg,
    color: Colors.primary[500],
  },
});

export default TermsOfServiceScreen;
