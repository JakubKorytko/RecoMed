import React from 'react';
import { Text, View } from 'react-native';
import PasswordRules from '@components/PasswordRules';
import FormField from '@components/FormField';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';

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
      <FormField
        label={content('common.currentPassword')}
        value={currentPassword}
        onChangeText={onCurrentPasswordChange}
        error={changeErrors.currentPassword}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
      />
      <FormField
        label={content('common.newPassword')}
        value={newPassword}
        onChangeText={onNewPasswordChange}
        error={changeErrors.newPassword}
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <PasswordRules password={newPassword} />
      <FormField
        label={content('common.confirmPassword')}
        value={newPasswordConfirm}
        onChangeText={onNewPasswordConfirmChange}
        error={changeErrors.newPasswordConfirm}
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      {changeErrors.formError ? (
        <Text style={[styles.formError, { color: colors.error }]}>
          {changeErrors.formError}
        </Text>
      ) : null}
      <Interactive
        style={[
          styles.button,
          {
            borderColor: colors.primary[500],
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          },
        ]}
        hoverStyle={{ backgroundColor: withAlpha(colors.primary[500], 'soft') }}
        onPress={() => {
          void onSubmit();
        }}
        disabled={changeSubmitting}
      >
        <Text style={[styles.buttonText, { color: colors.primary[500] }]}>
          {changeSubmitting
            ? content('common.submitting')
            : content('common.updatePassword')}
        </Text>
      </Interactive>
    </View>
  );
}

export default ChangePasswordForm;
