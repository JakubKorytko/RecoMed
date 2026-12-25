import type Tutorial from './Tutorial';
import type { Language } from '@src/content/types';

type Layout = 'wide' | 'narrow';

interface Scenario {
  /** Starts on the login screen instead of inside the demo. */
  fromLogin: boolean;
  title: (lang: Language) => string;
  play: (app: Tutorial, layout: Layout) => Promise<void>;
}

export type { Layout, Scenario };
