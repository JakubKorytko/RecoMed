import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import styles from './styles';
import type { LoginFormProps } from './types';

function LoginForm({
  username,
  password,
  submitting,
  fieldErrors,
  formError,
  onUsernameChange,
  onPasswordChange,
  onSubmit,
}: LoginFormProps) {
  const { colors } = useTheme();
  const { content } = useContent();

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
      <View style={[styles.logo, { backgroundColor: colors.primary[500] }]}>
        <Ionicons name="medical" size={26} color="#FFFFFF" />
      </View>
      <Text style={[styles.brand, { color: colors.text.primary }]}>
        {values.appName}
      </Text>
      <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
        {content('login.signInToContinue')}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            color: colors.text.primary,
            borderColor: colors.border.default,
          },
        ]}
        placeholder={content('common.username')}
        placeholderTextColor={colors.text.tertiary}
        value={username}
        onChangeText={onUsernameChange}
        autoCapitalize="none"
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
      />
      {fieldErrors.username ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {fieldErrors.username}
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
        placeholder={content('common.password')}
        placeholderTextColor={colors.text.tertiary}
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => {
          void onSubmit();
        }}
      />
      {fieldErrors.password ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {fieldErrors.password}
        </Text>
      ) : null}
      {formError ? (
        <Text style={[styles.formError, { color: colors.error }]}>
          {formError}
        </Text>
      ) : null}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary[500] }]}
        onPress={() => {
          void onSubmit();
        }}
        disabled={submitting}
      >
        <Text style={styles.buttonText}>
          {submitting ? content('login.signingIn') : content('login.signIn')}
        </Text>
      </TouchableOpacity>
      <Link href={'/auth/register'} asChild>
        <TouchableOpacity>
          <Text style={[styles.link, { color: colors.primary[500] }]}>
            {content('login.createAccount')}
          </Text>
        </TouchableOpacity>
      </Link>
      <Link href={'/auth/reset-password'} asChild>
        <TouchableOpacity style={styles.secondaryLinkButton}>
          <Text style={[styles.link, { color: colors.primary[500] }]}>
            {content('common.forgotPassword')}
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

export default LoginForm;
