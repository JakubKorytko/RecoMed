import React from 'react';
import LinkCard from '@components/LinkCard';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { isDemo } from '@src/utils/featureFlags';

function GetStartedCard() {
  const { content } = useContent();
  const router = useAppRouter();

  if (!isDemo()) return null;

  return (
    <LinkCard
      icon="play-circle"
      title={content('home.getStarted')}
      subtitle={content('home.getStartedSubtitle')}
      onPress={() => router.push('/support/video-tutorials')}
    />
  );
}

export default GetStartedCard;
