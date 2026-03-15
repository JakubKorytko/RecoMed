import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import InfoBanner from '@components/InfoBanner';
import { useTheme } from '@src/context/ThemeContext';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import styles from './styles';

function VerificationBanner() {
  const { colors } = useTheme();
  const { labels, actions } = useProfileEdit();

  return (
    <InfoBanner
      variant="success"
      title={labels.verifiedTitle}
      message={labels.verifiedMessage}
      icon="shield-checkmark"
      rightElement={
        <TouchableOpacity
          style={styles.verificationLink}
          onPress={actions.handleUpdateVerification}
        >
          <Text
            style={[
              styles.verificationLinkText,
              { color: colors.primary[500] },
            ]}
          >
            {labels.update}
          </Text>
          <Ionicons
            name="chevron-forward"
            size={16}
            color={colors.primary[500]}
          />
        </TouchableOpacity>
      }
    />
  );
}

export default VerificationBanner;
