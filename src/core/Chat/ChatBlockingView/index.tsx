import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import { APIStatus } from '@api';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { ChatBlockingViewProps } from './types';

function ChatBlockingView({ loading, handleBack }: ChatBlockingViewProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  if (!loading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header title={content('chat.title')} showBack onBack={handleBack} />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            {content('chat.conversationNotFound')}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={content('chat.title')} showBack onBack={handleBack} />
      <ApiStatusView
        status={APIStatus.loading}
        placeholderItemStyle={{ minHeight: 54, borderRadius: 14, width: 110 }}
        placeholderCount={4}
        placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        placeholderSpecificStyles={{
          1: { width: 160 },
          2: { width: 130, alignSelf: 'flex-end' },
        }}
      />
    </View>
  );
}

export default ChatBlockingView;
