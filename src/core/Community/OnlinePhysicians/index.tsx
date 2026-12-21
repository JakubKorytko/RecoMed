import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { OnlinePhysiciansProps } from './types';

function OnlinePhysicians({
  physicians,
  onPhysicianPress,
}: OnlinePhysiciansProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const { currentUser } = useDataBank();

  const onlinePhysicians = physicians.filter(
    (p) => p.isOnline && p.id !== currentUser?.id,
  );

  if (onlinePhysicians.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text
        style={[
          styles.title,
          isWide ? styles.titleWide : null,
          { color: colors.text.primary },
        ]}
      >
        {content('chat.messages.onlineNow')}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          isWide ? styles.scrollWide : null,
        ]}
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
