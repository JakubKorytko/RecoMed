import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import styles from './styles';
import type { RegisterFormProps } from './types';

function RegisterForm({
  username,
  email,
  password,
  submitting,
  fieldErrors,
  formError,
  onUsernameChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: RegisterFormProps) {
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
        {content('login.createYourAccount')}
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
        autoComplete="username-new"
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
        placeholder={content('common.email')}
        placeholderTextColor={colors.text.tertiary}
        value={email}
        onChangeText={onEmailChange}
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
      />
      {fieldErrors.email ? (
        <Text style={[styles.inlineError, { color: colors.error }]}>
          {fieldErrors.email}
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
        autoComplete="new-password"
        textContentType="newPassword"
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
          {submitting
            ? content('login.creatingAccount')
            : content('login.createAccount')}
        </Text>
      </TouchableOpacity>
      <Link href={'/auth/login'} asChild>
        <TouchableOpacity>
          <Text style={[styles.link, { color: colors.primary[500] }]}>
            {content('login.backToLogin')}
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

export default RegisterForm;
