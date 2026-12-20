import React from 'react';
import { View } from 'react-native';
import LegalWide from '@components/LegalDocument/Wide';
import { useTheme } from '@src/context/ThemeContext';
import { ContactCard, Intro, LastUpdated } from './Blocks';
import usePolicySections from './usePolicySections';
import styles from './styles';

function PrivacyPolicyWide() {
  const { colors } = useTheme();
  const sections = usePolicySections();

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
          aside={<ContactCard />}
          footer={null}
        />
      </View>
    </View>
  );
}

export default PrivacyPolicyWide;
