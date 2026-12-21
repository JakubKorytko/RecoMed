import { VideoView, useVideoPlayer } from 'expo-video';
import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import type { TutorialPlayerProps } from './types';

const WIDE_RATIO = 16 / 9;
const NARROW_RATIO = 9 / 16;

function TutorialPlayer({ source, isPortrait }: TutorialPlayerProps) {
  'use no memo';

  const { width, height } = useWindowDimensions();
  const player = useVideoPlayer(source);
  const ratio = isPortrait ? NARROW_RATIO : WIDE_RATIO;
  const maxWidth = Math.min(width - 32, 880);
  const maxHeight = height * 0.6;
  const playerWidth = isPortrait
    ? Math.min(maxWidth, maxHeight * ratio)
    : '100%';

  return (
    <View
      style={{
        width: playerWidth,
        maxWidth: 880,
        aspectRatio: ratio,
        alignSelf: 'center',
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#000000',
      }}
    >
      <VideoView
        player={player}
        style={{ width: '100%', height: '100%' }}
        nativeControls
        playsInline
        contentFit="contain"
      />
    </View>
  );
}

export default TutorialPlayer;
