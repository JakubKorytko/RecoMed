import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import InfoBanner from '@components/InfoBanner';
import { useAppRouter } from '@navigation';
import { useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { InfoBannerVariant } from '@components/InfoBanner/types';

const VARIANTS: Record<string, InfoBannerVariant> = {
  none: 'info',
  pending: 'warning',
  verified: 'success',
  rejected: 'error',
};

function VerificationBanner() {
  const { colors } = useTheme();
  const { content } = useContent();
  const router = useAppRouter();
  const { value } = useAPI('user$getVerification', {
    placeholder: { status: 'none' as const },
  });
  const { status } = value;

  return (
    <InfoBanner
      variant={VARIANTS[status]}
      title={content(`verification.status.${status}`)}
      message={content(`verification.banner.${status}`)}
      icon="shield-checkmark"
      rightElement={
        <TouchableOpacity
          style={styles.verificationLink}
          onPress={() => router.push('/settings/verification')}
        >
          <Text
            style={[
              styles.verificationLinkText,
              { color: colors.primary[500] },
            ]}
          >
            {content('verification.openDetails')}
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
