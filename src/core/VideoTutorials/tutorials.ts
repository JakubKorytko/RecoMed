import type { Tutorial } from './types';

// Every topic uses the same placeholder clips until real recordings replace these files.
const WIDE = require('../../../assets/videos/tutorial-wide.mp4') as number;
const NARROW = require('../../../assets/videos/tutorial-narrow.mp4') as number;

const TUTORIALS: Tutorial[] = [
  { id: 'gettingStarted', wide: WIDE, narrow: NARROW },
  { id: 'postingCase', wide: WIDE, narrow: NARROW },
  { id: 'discussions', wide: WIDE, narrow: NARROW },
  { id: 'drugTools', wide: WIDE, narrow: NARROW },
  { id: 'messagesAndProfile', wide: WIDE, narrow: NARROW },
];

export default TUTORIALS;
