import React, { useState } from 'react';
import { Linking, Platform, StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import { useDataBank } from '@src/context/DataBankContext';
import { useModal } from '@src/context/ModalContext';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Colors from '@src/theme/colors';
import values from '@src/values';
import HelpCenterWide from '#app/HelpCenter/Wide';
import HelpCenterCompact from '#app/HelpCenter/Compact';
import type { HelpCenterFAQ } from '#app/HelpCenter/types';

function HelpCenterScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { currentUser } = useDataBank();
  const { showModal } = useModal();
  const { isWide } = useResponsiveLayout();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqData = Object.values(
    contentGroup('faq.questions'),
  ) as HelpCenterFAQ[];
  const mailDrafts = contentGroup('helpCenter.mailDrafts');
  const communityGuidelines = contentGroup('helpCenter.communityGuidelines');
  const emergency = contentGroup('helpCenter.emergency');

  const filteredFAQ = faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const userName =
    currentUser?.name ?? currentUser?.username ?? content('common.unknown');
  const userId = currentUser?.id;

  const openSupportEmail = async (subject: string, body: string) => {
    const url = `mailto:${values.email.support}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    await Linking.openURL(url);
  };

  const contactSupport = () => {
    void openSupportEmail(
      mailDrafts.supportSubject(userName),
      mailDrafts.supportBody({
        appName: values.appName,
        appVersion: values.version,
        platform: Platform.OS,
        environment: values.env,
        userName,
        userId,
      }),
    );
  };

  const reportBug = () => {
    void openSupportEmail(
      mailDrafts.bugSubject(userName),
      mailDrafts.bugBody({
        appName: values.appName,
        appVersion: values.version,
        platform: Platform.OS,
        environment: values.env,
        userName,
        userId,
      }),
    );
  };

  const featureRequest = () => {
    void openSupportEmail(
      mailDrafts.featureSubject(userName),
      mailDrafts.featureBody({
        appName: values.appName,
        appVersion: values.version,
        platform: Platform.OS,
        environment: values.env,
        userName,
        userId,
      }),
    );
  };

  const callEmergency = () => {
    void Linking.openURL(`tel:${values.emergency.phone}`);
  };

  const communityGuidelinesHandler = () => {
    showModal({
      title: communityGuidelines.title,
      message: communityGuidelines.message,
      icon: 'shield-checkmark-outline',
      iconColor: colors.primary[500],
      scrollViewStyles: {
        maxHeight: 400,
        padding: 10,
      },
      buttons: [{ text: communityGuidelines.gotIt, primary: true }],
    });
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('helpCenter.title')}
        showBack
        onBack={() => router.back()}
      />
      {isWide ? (
        <HelpCenterWide
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filteredFAQ={filteredFAQ}
          openFAQ={openFAQ}
          setOpenFAQ={setOpenFAQ}
          contactSupport={contactSupport}
          reportBug={reportBug}
          featureRequest={featureRequest}
          communityGuidelines={communityGuidelinesHandler}
          emergencyTitle={emergency.title}
          emergencyMessage={emergency.message}
          emergencyCallLabel={emergency.call911}
          callEmergency={callEmergency}
        />
      ) : (
        <View style={styles.body}>
          <HelpCenterCompact
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filteredFAQ={filteredFAQ}
            openFAQ={openFAQ}
            setOpenFAQ={setOpenFAQ}
            contactSupport={contactSupport}
            reportBug={reportBug}
            featureRequest={featureRequest}
            communityGuidelines={communityGuidelinesHandler}
            emergencyTitle={emergency.title}
            emergencyMessage={emergency.message}
            emergencyCallLabel={emergency.call911}
            callEmergency={callEmergency}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.primary },
  body: { flex: 1, minHeight: 0 },
});

export default HelpCenterScreen;
