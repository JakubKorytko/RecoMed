import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ProfileBioProps } from './types';
import type { ViewStyle } from 'react-native';

const ICON_TILT: ViewStyle = {
  transitionProperty: 'transform',
  transitionDuration: 180,
};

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
        <Interactive
          style={styles.editButton}
          hoverStyle={{
            backgroundColor: withAlpha(colors.primary[500], 'soft'),
          }}
          pressedScale={0.9}
          onPress={onEdit}
        >
          {({ hovered }) => (
            <Animated.View
              style={[
                ICON_TILT,
                { transform: [{ rotate: hovered ? '-14deg' : '0deg' }] },
              ]}
            >
              <Ionicons
                name="create-outline"
                size={18}
                color={colors.primary[500]}
              />
            </Animated.View>
          )}
        </Interactive>
      </View>
      <Text style={[styles.text, { color: colors.text.secondary }]}>{bio}</Text>
    </Card>
  );
}

export default ProfileBio;
