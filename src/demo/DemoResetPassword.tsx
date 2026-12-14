import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import RecoveryCode from './RecoveryCode';
import {
  demoErrorMessage,
  getRecoveryQuestion,
  resetDemoPassword,
} from './session';
import styles from './styles';

type Question = { question: string | null; hint: string | null };

/** Username first, then the security question or recovery code of that account. */
function DemoResetPassword() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const [username, setUsername] = useState('');
  const [question, setQuestion] = useState<Question | null>(null);
  const [secret, setSecret] = useState('');
  const [password, setPassword] = useState('');
  const [newCode, setNewCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const backToLogin = () => {
    router.replace({
      pathname: '/auth/login',
      params: { username: username.trim() },
    });
  };

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      if (!question) {
        setQuestion(await getRecoveryQuestion(username.trim()));
      } else {
        const result = await resetDemoPassword({
          username: username.trim(),
          secret,
          password,
        });
        if (result.recoveryCode) {
          setNewCode(result.recoveryCode);
        } else {
          backToLogin();
        }
      }
    } catch (failure) {
      setError(demoErrorMessage(failure) ?? content('demo.failed'));
    }
    setBusy(false);
  };

  if (newCode) {
    return <RecoveryCode code={newCode} onContinue={backToLogin} />;
  }

  const inputStyle = [
    styles.input,
    { color: colors.text.primary, borderColor: colors.border.default },
  ];

  return (
    <View style={styles.group}>
      <TextInput
        style={inputStyle}
        placeholder={content('common.username')}
        placeholderTextColor={colors.text.tertiary}
        value={username}
        onChangeText={(value) => {
          setUsername(value);
          setQuestion(null);
        }}
        autoCapitalize="none"
      />
      {question ? (
        <>
          <Text style={[styles.text, { color: colors.text.primary }]}>
            {question.question ?? content('demo.enterCode')}
          </Text>
          {question.hint ? (
            <Text style={[styles.text, { color: colors.text.tertiary }]}>
              {content('demo.hint', question.hint)}
            </Text>
          ) : null}
          <TextInput
            style={inputStyle}
            placeholder={content(
              question.question ? 'demo.answer' : 'demo.recoveryCode',
            )}
            placeholderTextColor={colors.text.tertiary}
            value={secret}
            onChangeText={setSecret}
            autoCapitalize="none"
          />
          <TextInput
            style={inputStyle}
            placeholder={content('demo.newPassword')}
            placeholderTextColor={colors.text.tertiary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </>
      ) : null}
      {error ? (
        <Text style={[styles.text, { color: colors.error }]}>{error}</Text>
      ) : null}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary[500] }]}
        disabled={busy || !username.trim()}
        onPress={() => {
          void submit();
        }}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>
          {content(question ? 'demo.setPassword' : 'demo.next')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default DemoResetPassword;
