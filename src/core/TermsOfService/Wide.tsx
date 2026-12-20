import React from 'react';
import { View } from 'react-native';
import LegalWide from '@components/LegalDocument/Wide';
import { useTheme } from '@src/context/ThemeContext';
import { Agreement, Contact, Intro, LastUpdated, Notice } from './Blocks';
import useTermsSections from './useTermsSections';
import styles from './styles';

function TermsOfServiceWide() {
  const { colors } = useTheme();
  const sections = useTermsSections();

  return (
    <View
      style={[styles.widePage, { backgroundColor: colors.background.primary }]}
    >
      <View style={styles.wideBody}>
        <LegalWide
          sections={sections}
          top={
            <>
              <LastUpdated />
              <Intro />
            </>
          }
          aside={
            <>
              <Notice />
              <Contact />
            </>
          }
          footer={<Agreement />}
        />
      </View>
    </View>
  );
}

export default TermsOfServiceWide;
