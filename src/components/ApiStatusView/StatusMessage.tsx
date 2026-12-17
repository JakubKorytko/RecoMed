import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Button from '@components/Button';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { getStatusMessage, isProblemStatus } from './statusInfo';
import styles from './styles';
import type { APIStatusValue } from '@api';
import type { StyleProp, ViewStyle } from 'react-native';

type StatusMessageProps = {
  status: APIStatusValue;
  onRetry?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
};

function StatusMessage({
  status,
  onRetry,
  containerStyle,
}: StatusMessageProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const message = getStatusMessage(status, content);

  if (!message) return null;

  return (
    <View style={[styles.container, containerStyle]}>
      <View
        style={[
          styles.messageCard,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <Ionicons name={message.icon} size={32} color={colors.text.tertiary} />
        <Text style={[styles.statusTitle, { color: colors.text.primary }]}>
          {message.title}
        </Text>
        <Text style={[styles.statusMessage, { color: colors.text.secondary }]}>
          {message.message}
        </Text>
        {onRetry && isProblemStatus(status) ? (
          <Button
            title={content('common.retry')}
            onPress={() => {
              onRetry();
            }}
            variant="outline"
            style={styles.retryButton}
          />
        ) : null}
      </View>
    </View>
  );
}

export default StatusMessage;
