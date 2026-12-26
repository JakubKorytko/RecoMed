import type { VideoSource } from 'expo-video';
import type { Language } from '@src/content/types';

type TutorialId =
  | 'gettingStarted'
  | 'postingCase'
  | 'reviewingCase'
  | 'discussions'
  | 'drugTools'
  | 'messagesAndProfile';

type Tutorial = {
  id: TutorialId;
  wide: Record<Language, VideoSource>;
  narrow: Record<Language, VideoSource>;
};

type TutorialPlayerProps = {
  source: VideoSource;
  isPortrait: boolean;
};

export type { Tutorial, TutorialId, TutorialPlayerProps };
