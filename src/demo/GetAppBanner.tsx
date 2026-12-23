import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Linking, Platform, Text, View } from 'react-native';
import Card from '@components/Card';
import Interactive from '@components/Interactive';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { isDemo } from '@src/utils/featureFlags';
import values from '@src/values';
import styles from './styles';

/** The public demo runs in a browser; this points visitors to the native build. */
function GetAppBanner() {
  const { content } = useContent();
  const { colors } = useTheme();

  if (Platform.OS !== 'web' || !isDemo()) return null;

  return (
    <View style={styles.getApp}>
      <Card>
        <Interactive
          style={styles.getAppRow}
          onPress={() => void Linking.openURL(values.repositoryUrl)}
        >
          <Ionicons name="logo-apple" size={22} color={colors.text.primary} />
          <Ionicons name="logo-android" size={22} color={colors.text.primary} />
          <Text style={[styles.getAppLabel, { color: colors.text.primary }]}>
            {content('demo.getApp')}
          </Text>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.text.tertiary}
          />
        </Interactive>
      </Card>
    </View>
  );
}

export default GetAppBanner;
