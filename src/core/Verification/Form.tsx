import React, { useState } from 'react';
import { Text, View } from 'react-native';
import FormField from '@components/FormField';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { VerificationFormProps } from './types';

// Mirrors the server rule for license numbers.
const LICENSE_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 ./-]{2,}$/;

function VerificationForm({
  initial,
  status,
  submitting,
  formError,
  onSubmit,
}: VerificationFormProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const editing = status === 'pending';
  const [form, setForm] = useState({
    institution: (editing && initial.institution) || '',
    credentials: (editing && initial.credentials) || '',
    licenseNumber: (editing && initial.licenseNumber) || '',
    note: (editing && initial.note) || '',
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  const setField = (key: keyof typeof form) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = () => {
    const values = {
      institution: form.institution.trim(),
      credentials: form.credentials.trim(),
      licenseNumber: form.licenseNumber.trim(),
      note: form.note.trim(),
    };
    const required = content('verification.required');
    let licenseError: string | undefined;
    if (!values.licenseNumber) licenseError = required;
    else if (!LICENSE_PATTERN.test(values.licenseNumber)) {
      licenseError = content('verification.licenseInvalid');
    }
    const nextErrors = {
      institution: values.institution ? undefined : required,
      credentials: values.credentials ? undefined : required,
      licenseNumber: licenseError,
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    onSubmit(values);
  };

  return (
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
        error={errors.institution}
        maxLength={200}
      />
      <FormField
        label={content('verification.credentials')}
        hint={content('verification.credentialsHint')}
        value={form.credentials}
        onChangeText={setField('credentials')}
        error={errors.credentials}
        maxLength={200}
      />
      <FormField
        label={content('verification.licenseNumber')}
        value={form.licenseNumber}
        onChangeText={setField('licenseNumber')}
        error={errors.licenseNumber}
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
        <Text style={[styles.body, { color: colors.error }]}>{formError}</Text>
      ) : null}
      <Button
        title={content(
          status === 'none' ? 'verification.submit' : 'verification.resubmit',
        )}
        onPress={submit}
        loading={submitting}
        disabled={submitting}
      />
    </View>
  );
}

export default VerificationForm;
