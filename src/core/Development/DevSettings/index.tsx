import { View } from 'react-native';
import React from 'react';
import Card from '@components/Card';
import MenuItem from '#app/Profile/MenuItem';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useDevSettingsModal from '#app/Development/DevSettings/useDevSettingsModal';
import styles from './styles';

function DevSettings() {
  const { colors } = useTheme();
  const { content } = useContent();
  const invokeModal = useDevSettingsModal();

  return (
    <View style={styles.section}>
      <Card style={styles.card}>
        <MenuItem
          icon="bug"
          label={content('development.devSettings')}
          onPress={invokeModal}
          showArrow
          color={colors.success}
        />
      </Card>
    </View>
  );
}

export default DevSettings;
