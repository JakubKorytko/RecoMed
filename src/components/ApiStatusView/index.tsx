import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { APIStatus } from '@api';
import LoadingSpinner from '@components/LoadingSpinner';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { ApiStatusViewProps } from './types';

const ApiStatusView = ({
  status,
  children,
  loadingMessage,
  offlineMessage = 'You are offline.',
  failedMessage = 'Something went wrong.',
  fatalMessage = 'Service is unavailable.',
  idleFallback = null,
}: ApiStatusViewProps) => {
  const { colors } = useTheme();

  if (status === APIStatus.success) return <>{children}</>;
  if (status === APIStatus.idle) return <>{idleFallback}</>;

  if (status === APIStatus.loading) {
    return <LoadingSpinner message={loadingMessage} />;
  }

  const isOfflineStatus = status === APIStatus.offline;
  let message = failedMessage;
  if (status === APIStatus.fatal) {
    message = fatalMessage;
  }
  if (isOfflineStatus) {
    message = offlineMessage;
  }

  return (
    <View style={styles.container}>
      {isOfflineStatus && (
        <Ionicons
          name="cloud-offline-outline"
          size={24}
          color={colors.text.secondary}
          style={styles.icon}
        />
      )}
      <Text
        style={[
          styles.message,
          { color: colors.text.secondary },
          !isOfflineStatus && styles.messageSpaced,
        ]}
      >
        {message}
      </Text>
    </View>
  );
};

export default ApiStatusView;
