import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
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
          <ScrollView
            style={styles.wideMainScroll}
            contentContainerStyle={styles.wideMainScrollContent}
          >
            <View style={styles.wideMain}>
              <View style={styles.wideTop}>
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
                    styles.sidebarCard,
                    {
                      backgroundColor: colors.background.secondary,
                      borderColor: colors.border.default,
                    },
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

                  <View
                    style={[
                      styles.sidebarRow,
                      { borderTopColor: colors.border.default },
                    ]}
                  >
                    <View style={styles.warningHeader}>
                      <Ionicons
                        name="warning"
                        size={18}
                        color={colors.warning}
                      />
                      <Text
                        style={[
                          styles.warningTitle,
                          { color: colors.text.primary },
                        ]}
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
                  </View>

                  <View
                    style={[
                      styles.sidebarRow,
                      { borderTopColor: colors.border.default },
                    ]}
                  >
                    <View style={styles.warningHeader}>
                      <Ionicons
                        name="checkmark-circle"
                        size={18}
                        color={colors.success}
                      />
                    </View>
                    <Text
                      style={[
                        styles.agreementText,
                        { color: colors.text.secondary },
                      ]}
                    >
                      {content('termsOfService.agreement')}
                    </Text>
                  </View>
                </Card>
              </View>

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
          </ScrollView>
        </View>
      </View>
    </View>
  );
}

export default TermsOfServiceWide;
