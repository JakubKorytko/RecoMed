import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import { useAppRouter } from '@navigation';
import { callAPI } from '@api';
import Storage from '@src/Storage';
import Button from '@components/Button';
import LoadingSpinner from '@components/LoadingSpinner';
import RecoveryCodeGate from '@src/demo/RecoveryCodeGate';
import { requestRecoveryCode } from '@src/demo/session';
import { useTheme } from '@src/context/ThemeContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useContent } from '@src/context/ContentContext';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';
import useConfirmPress from '#app/Profile/ProfileMenu/useConfirmPress';

function RecoveryCodeScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser, refreshCurrentUser } = useDataBank();
  const [code, setCode] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  // eslint-disable-next-line no-restricted-syntax -- A second request would void the code on screen
  const requestedRef = useRef(false);

  const pending = currentUser?.needsRecoveryCode === true;

  useEffect(() => {
    if (!pending || requestedRef.current) return;
    requestedRef.current = true;
    requestRecoveryCode()
      .then(({ recoveryCode }) => setCode(recoveryCode))
      .catch(() => setFailed(true));
  }, [pending]);

  const signOut = useConfirmPress(() => {
    void (async () => {
      await callAPI('user$logout', { params: undefined, body: undefined });
      await Storage.removeItem(Storage.keys.authToken);
      await refreshCurrentUser();
      router.replace('/auth/login');
    })();
  });

  return (
    <KeyboardAwareScrollView
      bottomOffset={24}
      style={{ backgroundColor: colors.background.primary }}
      contentContainerStyle={styles.page}
    >
      <View style={styles.column}>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {content('demo.codeGateTitle')}
        </Text>
        <Text style={[styles.text, { color: colors.text.secondary }]}>
          {content('demo.codeGateBody')}
        </Text>
        <RecoveryCodeGate
          framed
          code={code}
          username={currentUser?.username ?? ''}
          onConfirmed={refreshCurrentUser}
        >
          {failed ? (
            <Text style={[styles.text, { color: colors.error }]}>
              {content('demo.codeNotSaved')}
            </Text>
          ) : (
            <LoadingSpinner />
          )}
        </RecoveryCodeGate>
        <Button
          title={content(
            signOut.armed
              ? 'profile.menuItems.confirmSignOut'
              : 'profile.completionGate.signOut',
          )}
          onPress={signOut.press}
          variant="outline"
          size="sm"
          style={styles.signOut}
        />
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Sizes.spacing.lg,
  },
  column: {
    width: '100%',
    maxWidth: 420,
    gap: Sizes.spacing.md,
  },
  title: {
    ...Typography.headline.sm,
    textAlign: 'center',
  },
  text: {
    ...Typography.body.sm,
    textAlign: 'center',
  },
  signOut: {
    alignSelf: 'center',
  },
});

export default RecoveryCodeScreen;
