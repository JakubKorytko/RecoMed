import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import styles from './styles';

function OnlineStatus() {
  const { colors } = useTheme();
  const { labels } = usePhysiciansAll();

  return (
    <View style={styles.container}>
      <View style={[styles.indicator, { backgroundColor: colors.success }]} />
      <Text style={[styles.text, { color: colors.success }]}>
        {labels.onlineText}
      </Text>
    </View>
  );
}

export default OnlineStatus;
