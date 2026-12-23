import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import VerificationForm from './Form';
import type { VerificationContentProps } from './types';

function VerificationContent({
  verification,
  submitting,
  formError,
  onSubmit,
  onCancel,
}: VerificationContentProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [editing, setEditing] = useState(false);

  const { status } = verification;
  const statusColor = {
    none: colors.text.secondary,
    pending: colors.warning,
    verified: colors.success,
    rejected: colors.error,
  }[status];
  const canSubmit = status === 'none' || status === 'rejected';

  const message = {
    none: content('verification.intro'),
    pending: content('verification.pendingMessage'),
    verified: content('verification.verifiedMessage'),
    rejected: content(
      'verification.rejectedMessage',
      verification.rejectReason ?? '',
    ),
  }[status];

  const submitted: [string, string | undefined][] = [
    [content('verification.institution'), verification.institution],
    [content('verification.credentials'), verification.credentials],
    [content('verification.licenseNumber'), verification.licenseNumber],
  ];

  return (
    <>
      <View
        style={[
          styles.card,
          {
            backgroundColor: withAlpha(statusColor, 'subtle'),
            borderColor: withAlpha(statusColor, 'strong'),
          },
        ]}
      >
        <View style={styles.statusRow}>
          <Ionicons
            name="shield-checkmark-outline"
            size={22}
            color={statusColor}
          />
          <Text style={[styles.title, { color: statusColor }]}>
            {content(`verification.status.${status}`)}
          </Text>
        </View>
        <Text style={[styles.body, { color: colors.text.secondary }]}>
          {message}
        </Text>
      </View>
      {status === 'pending' || status === 'verified' ? (
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
        >
          <Text style={[styles.title, { color: colors.text.primary }]}>
            {content('verification.details')}
          </Text>
          {submitted
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <Text
                key={label}
                style={[styles.fact, { color: colors.text.secondary }]}
              >
                {label}: {value}
              </Text>
            ))}
        </View>
      ) : null}
      {status === 'pending' && !editing ? (
        <View style={styles.actions}>
          <Button
            title={content('verification.edit')}
            variant="outline"
            onPress={() => setEditing(true)}
          />
          <Button
            title={content('verification.cancelRequest')}
            variant="outline"
            onPress={onCancel}
            disabled={submitting}
          />
        </View>
      ) : null}
      {canSubmit || editing ? (
        <VerificationForm
          initial={verification}
          status={status}
          submitting={submitting}
          formError={formError}
          onSubmit={onSubmit}
        />
      ) : null}
    </>
  );
}

export default VerificationContent;
