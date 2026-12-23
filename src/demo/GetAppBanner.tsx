import React from 'react';
import { Linking, Platform, View } from 'react-native';
import Card from '@components/Card';
import MenuItem from '#app/Profile/MenuItem';
import { useContent } from '@src/context/ContentContext';
import { isDemo } from '@src/utils/featureFlags';
import values from '@src/values';
import styles from './styles';

/** The public demo runs in a browser; this points visitors to the native build. */
function GetAppBanner() {
  const { content } = useContent();

  if (Platform.OS !== 'web' || !isDemo()) return null;

  return (
    <View style={styles.getApp}>
      <Card style={styles.panelCard}>
        <MenuItem
          icon="phone-portrait-outline"
          label={content('demo.getApp')}
          onPress={() => void Linking.openURL(values.repositoryUrl)}
        />
      </Card>
    </View>
  );
}

export default GetAppBanner;
