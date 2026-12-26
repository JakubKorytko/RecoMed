import type { Tutorial } from './types';
import type { VideoSource } from 'expo-video';

const TUTORIALS: Tutorial[] = [
  {
    id: 'gettingStarted',
    wide: {
      en: require('@assets/videos/tutorials/tutorial-gettingStarted-wide-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-gettingStarted-wide-pl.mp4') as VideoSource,
    },
    narrow: {
      en: require('@assets/videos/tutorials/tutorial-gettingStarted-narrow-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-gettingStarted-narrow-pl.mp4') as VideoSource,
    },
  },
  {
    id: 'postingCase',
    wide: {
      en: require('@assets/videos/tutorials/tutorial-postingCase-wide-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-postingCase-wide-pl.mp4') as VideoSource,
    },
    narrow: {
      en: require('@assets/videos/tutorials/tutorial-postingCase-narrow-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-postingCase-narrow-pl.mp4') as VideoSource,
    },
  },
  {
    id: 'reviewingCase',
    wide: {
      en: require('@assets/videos/tutorials/tutorial-reviewingCase-wide-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-reviewingCase-wide-pl.mp4') as VideoSource,
    },
    narrow: {
      en: require('@assets/videos/tutorials/tutorial-reviewingCase-narrow-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-reviewingCase-narrow-pl.mp4') as VideoSource,
    },
  },
  {
    id: 'discussions',
    wide: {
      en: require('@assets/videos/tutorials/tutorial-discussions-wide-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-discussions-wide-pl.mp4') as VideoSource,
    },
    narrow: {
      en: require('@assets/videos/tutorials/tutorial-discussions-narrow-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-discussions-narrow-pl.mp4') as VideoSource,
    },
  },
  {
    id: 'drugTools',
    wide: {
      en: require('@assets/videos/tutorials/tutorial-drugTools-wide-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-drugTools-wide-pl.mp4') as VideoSource,
    },
    narrow: {
      en: require('@assets/videos/tutorials/tutorial-drugTools-narrow-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-drugTools-narrow-pl.mp4') as VideoSource,
    },
  },
  {
    id: 'messagesAndProfile',
    wide: {
      en: require('@assets/videos/tutorials/tutorial-messagesAndProfile-wide-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-messagesAndProfile-wide-pl.mp4') as VideoSource,
    },
    narrow: {
      en: require('@assets/videos/tutorials/tutorial-messagesAndProfile-narrow-en.mp4') as VideoSource,
      pl: require('@assets/videos/tutorials/tutorial-messagesAndProfile-narrow-pl.mp4') as VideoSource,
    },
  },
];

export default TUTORIALS;
