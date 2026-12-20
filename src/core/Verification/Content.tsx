import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FormField from '@components/FormField';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { VerificationContentProps } from './types';

const EMPTY_FORM = { institution: '', credentials: '', licenseNumber: '' };

function VerificationContent({
  verification,
  submitting,
  formError,
  onSubmit,
}: VerificationContentProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [form, setForm] = useState({ ...EMPTY_FORM, note: '' });
  const [missing, setMissing] = useState<Record<string, boolean>>({});

  const { status } = verification;
  const statusColor = {
    none: colors.text.secondary,
    pending: colors.warning,
    verified: colors.success,
    rejected: colors.error,
  }[status];
  const canSubmit = status === 'none' || status === 'rejected';

  const setField = (key: keyof typeof form) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setMissing((prev) => ({ ...prev, [key]: false }));
  };

  const submit = () => {
    const nextMissing = {
      institution: !form.institution.trim(),
      credentials: !form.credentials.trim(),
      licenseNumber: !form.licenseNumber.trim(),
    };
    setMissing(nextMissing);
    if (Object.values(nextMissing).some(Boolean)) return;
    onSubmit({
      institution: form.institution.trim(),
      credentials: form.credentials.trim(),
      licenseNumber: form.licenseNumber.trim(),
      note: form.note.trim(),
    });
  };

  const required = (key: string) =>
    missing[key] ? content('verification.required') : undefined;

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
      {canSubmit ? (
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
            {content('verification.formTitle')}
          </Text>
          <FormField
            label={content('verification.institution')}
            hint={content('verification.institutionHint')}
            value={form.institution}
            onChangeText={setField('institution')}
            error={required('institution')}
            maxLength={200}
          />
          <FormField
            label={content('verification.credentials')}
            hint={content('verification.credentialsHint')}
            value={form.credentials}
            onChangeText={setField('credentials')}
            error={required('credentials')}
            maxLength={200}
          />
          <FormField
            label={content('verification.licenseNumber')}
            value={form.licenseNumber}
            onChangeText={setField('licenseNumber')}
            error={required('licenseNumber')}
            maxLength={100}
          />
          <FormField
            label={content('verification.note')}
            value={form.note}
            onChangeText={setField('note')}
            multiline
            numberOfLines={3}
            maxLength={500}
          />
          {formError ? (
            <Text style={[styles.body, { color: colors.error }]}>
              {formError}
            </Text>
          ) : null}
          <Button
            title={content(
              status === 'rejected'
                ? 'verification.resubmit'
                : 'verification.submit',
            )}
            onPress={submit}
            loading={submitting}
            disabled={submitting}
          />
        </View>
      ) : null}
    </>
  );
}

export default VerificationContent;
