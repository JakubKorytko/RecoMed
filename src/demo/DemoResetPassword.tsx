import React, { useState } from 'react';
import { Text, View } from 'react-native';
import PasswordRules from '@components/PasswordRules';
import FormField from '@components/FormField';
import { isStrongEnough } from '#app/Auth/validation';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import RecoveryCodeGate from './RecoveryCodeGate';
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
  const [confirmation, setConfirmation] = useState('');
  const [newCode, setNewCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mismatch = !!confirmation && confirmation !== password;

  const incomplete =
    !username.trim() ||
    (!!question &&
      (!secret.trim() ||
        !isStrongEnough(password) ||
        confirmation !== password));

  const backToLogin = () => {
    router.replace({
      pathname: '/auth/login',
      params: { username: username.trim() },
    });
  };

  const loadQuestion = async () => {
    setQuestion(await getRecoveryQuestion(username.trim()));
  };

  const changePassword = async () => {
    const { recoveryCode } = await resetDemoPassword({
      username: username.trim(),
      secret,
      password,
    });
    // Resetting by question issues no new code.
    if (!recoveryCode) {
      backToLogin();
      return;
    }
    setNewCode(recoveryCode);
  };

  const submit = async () => {
    setBusy(true);
    setError(null);
    const step = question ? changePassword : loadQuestion;
    try {
      await step();
    } catch (failure) {
      setError(demoErrorMessage(failure, content) ?? content('demo.failed'));
    }
    setBusy(false);
  };

  return (
    <RecoveryCodeGate code={newCode} username={username.trim()}>
      <View style={styles.group}>
        <FormField
          label={content('common.username')}
          value={username}
          onChangeText={(value) => {
            setUsername(value);
            setQuestion(null);
          }}
          autoCapitalize="none"
        />
        {question ? (
          <>
            <FormField
              label={question.question ?? content('demo.recoveryCode')}
              hint={
                question.hint ? content('demo.hint', question.hint) : undefined
              }
              value={secret}
              onChangeText={setSecret}
              autoCapitalize="none"
            />
            <FormField
              label={content('demo.newPassword')}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <PasswordRules password={password} />
            <FormField
              label={content('login.confirmPassword')}
              value={confirmation}
              onChangeText={setConfirmation}
              error={
                mismatch ? content('login.passwordsDoNotMatch') : undefined
              }
              secureTextEntry
            />
          </>
        ) : null}
        {error ? (
          <Text style={[styles.text, { color: colors.error }]}>{error}</Text>
        ) : null}
        <Interactive
          style={[
            styles.button,
            {
              borderColor: colors.primary[500],
              backgroundColor: withAlpha(colors.primary[500], 'subtle'),
            },
            (busy || incomplete) && styles.disabled,
          ]}
          hoverStyle={{
            backgroundColor: withAlpha(colors.primary[500], 'soft'),
          }}
          disabled={busy || incomplete}
          onPress={() => {
            void submit();
          }}
        >
          <Text style={[styles.buttonText, { color: colors.primary[500] }]}>
            {content(question ? 'demo.setPassword' : 'demo.next')}
          </Text>
        </Interactive>
      </View>
    </RecoveryCodeGate>
  );
}

export default DemoResetPassword;
