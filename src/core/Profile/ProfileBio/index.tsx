import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { ProfileBioProps } from './types';

function ProfileBio({ bio, onEdit }: ProfileBioProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Card
      style={{
        ...styles.card,
        backgroundColor: colors.background.secondary,
      }}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {content('profile.about')}
        </Text>
        <TouchableOpacity onPress={onEdit}>
          <Ionicons
            name="create-outline"
            size={18}
            color={colors.primary[500]}
          />
        </TouchableOpacity>
      </View>
      <Text style={[styles.text, { color: colors.text.secondary }]}>{bio}</Text>
    </Card>
  );
}

export default ProfileBio;
