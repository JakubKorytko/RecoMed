import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Avatar from '@components/Avatar';
import { shouldShowOnlineIndicators } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { OnlinePhysiciansProps } from './types';

function OnlinePhysicians({
  physicians,
  onPhysicianPress,
}: OnlinePhysiciansProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const showExtendedProfile = shouldShowOnlineIndicators();

  if (!showExtendedProfile) {
    return null;
  }

  const onlinePhysicians = physicians.filter((p) => p.isOnline);

  if (onlinePhysicians.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {content('chat.messages.onlineNow')}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {onlinePhysicians.map((physician) => (
          <TouchableOpacity
            key={physician.id}
            style={styles.item}
            onPress={() => onPhysicianPress(physician)}
          >
            <Avatar
              name={physician.name}
              uri={physician.avatar}
              size="lg"
              isOnline
              showStatus
            />
            <Text
              style={[styles.name, { color: colors.text.secondary }]}
              numberOfLines={1}
            >
              {physician.name.split(' ')[1]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

export default OnlinePhysicians;
