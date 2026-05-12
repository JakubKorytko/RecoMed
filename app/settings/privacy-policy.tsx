import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Header from '@components/Header';
import Card from '@components/Card';
import values from '@src/values';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';

interface PolicySectionProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  content: string;
  color?: string;
}

const PolicySection = ({ icon, title, content, color }: PolicySectionProps) => {
  const { colors } = useTheme();
  const iconColor = color || colors.primary[500];

  return (
    <Card
      style={[
        styles.policyCard,
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <View style={styles.policyHeader}>
        <View
          style={[styles.policyIcon, { backgroundColor: iconColor + '20' }]}
        >
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
        <Text style={[styles.policyTitle, { color: colors.text.primary }]}>
          {title}
        </Text>
      </View>
      <Text style={[styles.policyContent, { color: colors.text.secondary }]}>
        {content}
      </Text>
    </Card>
  );
};

function PrivacyPolicyScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { isWide } = useResponsiveLayout();
  const sectionTitles = contentGroup('privacyAndPolicy.sectionTitles');

  const policySections = (
    <>
      <PolicySection
        icon="finger-print-outline"
        title={sectionTitles.informationWeCollect}
        color={colors.primary[500]}
        content={content('privacyAndPolicy.informationWeCollect')}
      />

      <PolicySection
        icon="construct-outline"
        title={sectionTitles.howWeUseYourInformation}
        color={colors.info}
        content={content('privacyAndPolicy.howWeUseYourInformation')}
      />

      <PolicySection
        icon="share-social-outline"
        title={sectionTitles.informationSharing}
        color={colors.warning}
        content={content('privacyAndPolicy.informationSharing')}
      />

      {shouldShowBoldStatements('dataSecurity') && (
        <PolicySection
          icon="shield-checkmark-outline"
          title={sectionTitles.dataSecurity}
          color={colors.success}
          content={content('privacyAndPolicy.dataSecurity')}
        />
      )}

      <PolicySection
        icon="person-outline"
        title={sectionTitles.yourRights}
        color={colors.specializations.neurology}
        content={content('privacyAndPolicy.yourRights')}
      />

      <PolicySection
        icon="globe-outline"
        title={sectionTitles.dataRetention}
        color={colors.specializations.oncology}
        content={content('privacyAndPolicy.dataRetention')}
      />

      <PolicySection
        icon="notifications-outline"
        title={sectionTitles.updatesToThisPolicy}
        color={colors.text.secondary}
        content={content('privacyAndPolicy.updatesToThisPolicy')}
      />
    </>
  );

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('privacyAndPolicy.title')}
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
                    {content('privacyAndPolicy.lastUpdated')}
                  </Text>
                </View>

                <Card
                  style={[
                    styles.introCard,
                    {
                      backgroundColor: colors.primary[500] + '10',
                      borderColor: colors.primary[500] + '30',
                    },
                  ]}
                >
                  <Text
                    style={[styles.introText, { color: colors.text.secondary }]}
                  >
                    {content('privacyAndPolicy.introduction')}
                  </Text>
                </Card>

                <Card
                  style={[
                    styles.contactCard,
                    { backgroundColor: colors.background.secondary },
                  ]}
                >
                  <View style={styles.contactHeader}>
                    <Ionicons
                      name="mail-outline"
                      size={24}
                      color={colors.primary[500]}
                    />
                    <Text
                      style={[
                        styles.contactTitle,
                        { color: colors.text.primary },
                      ]}
                    >
                      {content('privacyAndPolicy.contactTitle')}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.contactText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {content('privacyAndPolicy.contactText')}
                  </Text>
                  <View style={styles.contactInfo}>
                    <Text
                      style={[
                        styles.contactLink,
                        { color: colors.primary[500] },
                      ]}
                    >
                      {values.email.support}
                    </Text>
                    <Text
                      style={[
                        styles.contactAddress,
                        { color: colors.text.tertiary },
                      ]}
                    >
                      {content('privacyAndPolicy.contactAddress')}
                    </Text>
                  </View>
                </Card>
              </View>

              <ScrollView
                style={styles.wideMainScroll}
                contentContainerStyle={styles.wideMainScrollContent}
                showsVerticalScrollIndicator={false}
              >
                <View style={styles.wideMain}>{policySections}</View>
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
                {content('privacyAndPolicy.lastUpdated')}
              </Text>
            </View>

            <Card
              style={[
                styles.introCard,
                {
                  backgroundColor: colors.primary[500] + '10',
                  borderColor: colors.primary[500] + '30',
                },
              ]}
            >
              <Text
                style={[styles.introText, { color: colors.text.secondary }]}
              >
                {content('privacyAndPolicy.introduction')}
              </Text>
            </Card>

            {policySections}

            <Card
              style={[
                styles.contactCard,
                { backgroundColor: colors.background.secondary },
              ]}
            >
              <View style={styles.contactHeader}>
                <Ionicons
                  name="mail-outline"
                  size={24}
                  color={colors.primary[500]}
                />
                <Text
                  style={[styles.contactTitle, { color: colors.text.primary }]}
                >
                  {content('privacyAndPolicy.contactTitle')}
                </Text>
              </View>
              <Text
                style={[styles.contactText, { color: colors.text.secondary }]}
              >
                {content('privacyAndPolicy.contactText')}
              </Text>
              <View style={styles.contactInfo}>
                <Text
                  style={[styles.contactLink, { color: colors.primary[500] }]}
                >
                  {values.email.support}
                </Text>
                <Text
                  style={[
                    styles.contactAddress,
                    { color: colors.text.tertiary },
                  ]}
                >
                  {content('privacyAndPolicy.contactAddress')}
                </Text>
              </View>
            </Card>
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
    alignItems: 'stretch',
    gap: Sizes.spacing.xl,
    flex: 1,
    minHeight: 0,
  },
  wideSidebar: {
    flexBasis: 360,
    flexGrow: 0,
    flexShrink: 0,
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
    maxWidth: 900,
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
    marginBottom: Sizes.spacing.lg,
    backgroundColor: Colors.primary[500] + '10',
    borderColor: Colors.primary[500] + '30',
    borderWidth: 1,
  },
  introText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  policyCard: {
    marginBottom: Sizes.spacing.md,
  },
  policyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  policyIcon: {
    width: 36,
    height: 36,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  policyTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  policyContent: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  contactCard: {
    marginTop: Sizes.spacing.md,
    backgroundColor: Colors.background.secondary,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.sm,
  },
  contactTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  contactText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.md,
  },
  contactInfo: {
    gap: Sizes.spacing.sm,
  },
  contactLink: {
    ...Typography.body.md,
    color: Colors.primary[500],
  },
  contactAddress: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    lineHeight: 20,
  },
});

export default PrivacyPolicyScreen;
