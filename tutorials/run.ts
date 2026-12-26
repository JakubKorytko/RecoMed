import { chromium } from 'playwright';
import runScenario from './lib/runScenario';
import discussions from './scenarios/discussions';
import drugTools from './scenarios/drugTools';
import gettingStarted from './scenarios/gettingStarted';
import messagesAndProfile from './scenarios/messagesAndProfile';
import postingCase from './scenarios/postingCase';
import reviewingCase from './scenarios/reviewingCase';
import type { Layout, Scenario } from './lib/types';
import type { Language } from '@src/content/types';

const BASE_URL = String(process.env.TUTORIAL_URL || 'http://localhost:8081');
const LANG: Language = process.env.TUTORIAL_LANG === 'pl' ? 'pl' : 'en';
const SCENARIOS: Record<string, Scenario> = {
  gettingStarted,
  postingCase,
  reviewingCase,
  discussions,
  drugTools,
  messagesAndProfile,
};

const LAYOUTS: Layout[] = ['wide', 'narrow'];

/** The given name if it is one of the known ones, or all of them. */
function pick<T extends string>(given: string | undefined, known: T[]): T[] {
  if (!given) return known;

  const match = known.find((name) => name === given);
  if (!match) throw new Error(`Unknown "${given}", use: ${known.join(', ')}`);

  return [match];
}

function readArguments() {
  const [mode, topic, layout] = process.argv.slice(2);
  if (mode !== 'check' && mode !== 'record') {
    throw new Error('usage: run.ts check|record [topic] [wide|narrow]');
  }

  return {
    record: mode === 'record',
    topics: pick(topic, Object.keys(SCENARIOS)),
    layouts: pick(layout, LAYOUTS),
  };
}

async function main() {
  const { record, topics, layouts } = readArguments();
  const browser = await chromium.launch({ channel: 'chrome' });
  let failed = 0;

  for (const topic of topics) {
    for (const layout of layouts) {
      try {
        await runScenario(browser, {
          scenario: SCENARIOS[topic],
          name: `tutorial-${topic}-${layout}-${LANG}`,
          layout,
          lang: LANG,
          record,
          baseUrl: BASE_URL,
        });
        console.log(`ok   ${topic} ${layout}`);
      } catch (error) {
        const reason = (error as Error).message.split('\n').slice(0, 6);
        console.log(`FAIL ${topic} ${layout}: ${reason.join(' / ')}`);
        failed += 1;
      }
    }
  }

  await browser.close();
  process.exit(failed ? 1 : 0);
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exit(1);
});
