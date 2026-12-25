import React from 'react';
import { Linking, Platform } from 'react-native';
import LinkCard from '@components/LinkCard';
import { useContent } from '@src/context/ContentContext';
import { isDemo } from '@src/utils/featureFlags';
import values from '@src/values';

/** The public demo runs in a browser; this points visitors to the native build. */
function GetAppBanner() {
  const { content } = useContent();

  if (Platform.OS !== 'web' || !isDemo()) return null;

  return (
    <LinkCard
      icon="phone-portrait-outline"
      title={content('demo.getApp')}
      subtitle={content('demo.getAppSubtitle')}
      onPress={() => void Linking.openURL(values.repositoryUrl)}
    />
  );
}

export default GetAppBanner;
