import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';
import PolicySection from './PolicySection';
import styles from './styles';

function PrivacyPolicyWide() {
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const sectionTitles = contentGroup('privacyAndPolicy.sectionTitles');

  return (
    <View
      style={[styles.widePage, { backgroundColor: colors.background.primary }]}
    >
      <View style={styles.wideBody}>
        <View style={styles.wideLayout}>
          <ScrollView
            style={styles.wideMainScroll}
            scrollBarPadding={16}
            showsVerticalScrollIndicator
            scrollBarTrackInset={{
              bottom: 8,
            }}
            scrollBarFillParent={false}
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
                    {content('privacyAndPolicy.lastUpdated')}
                  </Text>
                </View>

                <Card
                  style={[
                    styles.introCard,
                    {
                      backgroundColor: colors.background.secondary,
                      borderColor: colors.border.default,
                    },
                  ]}
                >
                  <Text
                    style={[styles.introText, { color: colors.text.secondary }]}
                  >
                    {content('privacyAndPolicy.introduction')}
                  </Text>
                  <View
                    style={[
                      styles.sidebarDivider,
                      { backgroundColor: colors.border.default },
                    ]}
                  />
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
              {shouldShowBoldStatements('dataSecurity') ? (
                <PolicySection
                  icon="shield-checkmark-outline"
                  title={sectionTitles.dataSecurity}
                  color={colors.success}
                  content={content('privacyAndPolicy.dataSecurity')}
                />
              ) : null}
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
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
}

export default PrivacyPolicyWide;
