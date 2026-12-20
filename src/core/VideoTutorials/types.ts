type TutorialId =
  | 'gettingStarted'
  | 'postingCase'
  | 'discussions'
  | 'drugTools'
  | 'messagesAndProfile';

type Tutorial = {
  id: TutorialId;
  wide: number;
  narrow: number;
};

type TutorialPlayerProps = {
  source: number;
  isPortrait: boolean;
};

export type { Tutorial, TutorialId, TutorialPlayerProps };
