import { VideoView, createVideoPlayer } from 'expo-video';
import React, { useState, useSyncExternalStore } from 'react';
import { View, useWindowDimensions } from 'react-native';
import type { VideoPlayer, VideoSource } from 'expo-video';
import type { TutorialPlayerProps } from './types';

const WIDE_RATIO = 16 / 9;
const NARROW_RATIO = 9 / 16;

// useVideoPlayer releases its player on StrictMode's effect replay, so each subscription gets its own
function createPlayerStore(source: VideoSource) {
  let player: VideoPlayer | null = null;

  return {
    subscribe: (onChange: () => void) => {
      player = createVideoPlayer(source);
      onChange();
      return () => {
        player?.release();
        player = null;
      };
    },
    getSnapshot: () => player,
  };
}

function TutorialPlayer({ source, isPortrait }: TutorialPlayerProps) {
  const { width, height } = useWindowDimensions();
  const [store] = useState(() => createPlayerStore(source));
  const player = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot,
  );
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
      {player ? (
        <VideoView
          player={player}
          style={{ width: '100%', height: '100%' }}
          nativeControls
          playsInline
          fullscreenOptions={{ enable: true }}
          contentFit="contain"
        />
      ) : null}
    </View>
  );
}

export default TutorialPlayer;
