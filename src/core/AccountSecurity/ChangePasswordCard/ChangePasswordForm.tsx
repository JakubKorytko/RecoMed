import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ChangePasswordFormProps } from '#app/AccountSecurity/ChangePasswordCard/types';

function ChangePasswordForm({
  currentPassword,
  newPassword,
  newPasswordConfirm,
  changeSubmitting,
  changeErrors,
  onCurrentPasswordChange,
  onNewPasswordChange,
  onNewPasswordConfirmChange,
  onSubmit,
}: ChangePasswordFormProps) {
  const { content } = useContent();
  const { colors } = useTheme();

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
      <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
        {content('privacyAndSecurity.changePassword')}
      </Text>
      <Text style={[styles.cardDescription, { color: colors.text.secondary }]}>
        {content('privacyAndSecurity.changePasswordDescription')}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            borderColor: colors.border.default,
          },
        ]}
        placeholder={content('common.currentPassword')}
        placeholderTextColor={colors.text.tertiary}
        value={currentPassword}
        onChangeText={onCurrentPasswordChange}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
      />
      {changeErrors.currentPassword ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {changeErrors.currentPassword}
        </Text>
      ) : null}
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            borderColor: colors.border.default,
          },
        ]}
        placeholder={content('common.newPassword')}
        placeholderTextColor={colors.text.tertiary}
        value={newPassword}
        onChangeText={onNewPasswordChange}
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      {changeErrors.newPassword ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {changeErrors.newPassword}
        </Text>
      ) : null}
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            borderColor: colors.border.default,
          },
        ]}
        placeholder={content('common.confirmPassword')}
        placeholderTextColor={colors.text.tertiary}
        value={newPasswordConfirm}
        onChangeText={onNewPasswordConfirmChange}
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      {changeErrors.newPasswordConfirm ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {changeErrors.newPasswordConfirm}
        </Text>
      ) : null}
      {changeErrors.formError ? (
        <Text style={[styles.formError, { color: colors.error }]}>
          {changeErrors.formError}
        </Text>
      ) : null}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary[500] }]}
        onPress={() => {
          void onSubmit();
        }}
        disabled={changeSubmitting}
      >
        <Text style={styles.buttonText}>
          {changeSubmitting
            ? content('common.submitting')
            : content('common.updatePassword')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default ChangePasswordForm;
