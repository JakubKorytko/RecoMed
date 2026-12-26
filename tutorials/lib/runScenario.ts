import fs from 'fs';
import path from 'path';
import { PHONE_WIDTH, SCREEN } from './config';
import { enterDemo, showLogin } from './demo';
import encode from './encode';
import overlay from './overlay';
import Tutorial from './Tutorial';
import type { Browser, BrowserContext } from 'playwright';
import type { Layout, Scenario } from './types';
import type { Language } from '@src/content/types';

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const CARDS = {
  en: { intro: 'RecoMed tutorial', outro: 'Try it yourself in the demo' },
  pl: { intro: 'Samouczek RecoMed', outro: 'Wypróbuj sam w wersji demo' },
};
const LAYOUTS = {
  wide: { width: 1280, height: 720 },
  narrow: { width: 450, height: 800 },
};

interface Run {
  scenario: Scenario;
  name: string;
  layout: Layout;
  lang: Language;
  record: boolean;
  baseUrl: string;
}

async function openContext(browser: Browser, { layout, lang, record }: Run) {
  const viewport = LAYOUTS[layout];
  const recordVideo = { dir: path.join(OUT, 'raw'), size: viewport };
  const context = await browser.newContext({
    viewport,
    colorScheme: 'dark',
    ...(record ? { recordVideo } : {}),
  });

  await context.addInitScript(
    (value) => localStorage.setItem('language', value),
    lang,
  );
  if (record) await addOverlay(context);

  return context;
}

async function addOverlay(context: BrowserContext) {
  const asset = (name: string) =>
    fs.readFileSync(path.join(__dirname, 'overlay', name), 'utf8');

  // tsx wraps functions in __name, which the page does not have.
  await context.addInitScript('window.__name = (fn) => fn;');
  await context.addInitScript(overlay, {
    phoneWidth: PHONE_WIDTH,
    screen: SCREEN,
    css: asset('overlay.css'),
    cursorSvg: asset('cursor.svg'),
  });
}

/** Returns how long the sign-in took, to be cut off the video. */
async function play(app: Tutorial, { scenario, layout, lang }: Run) {
  const started = Date.now();
  await showLogin(app);
  if (!scenario.fromLogin) await enterDemo(app);
  const skipMs = Date.now() - started;

  await app.captions.showTitleCard(scenario.title(lang), CARDS[lang].intro);
  await app.captions.hideTitleCard();
  await scenario.play(app, layout);
  await app.captions.clear();
  await app.captions.showTitleCard('RecoMed', CARDS[lang].outro);

  return skipMs;
}

async function runScenario(browser: Browser, run: Run) {
  const { record, lang, baseUrl, name } = run;
  const context = await openContext(browser, run);
  const page = await context.newPage();
  const app = new Tutorial(page, { record, baseUrl, lang });
  let skipMs = 0;

  try {
    skipMs = await play(app, run);
    if (process.env.TUTORIAL_TRACE) console.log(app.trace.join('\n'));
  } catch (error) {
    fs.mkdirSync(OUT, { recursive: true });
    await page.screenshot({ path: path.join(OUT, `${name}-failed.png`) });
    throw error;
  } finally {
    await context.close();
  }

  const video = page.video();
  if (!video) return;

  encode({
    raw: await video.path(),
    target: path.join(OUT, `${name}.mp4`),
    skipMs,
  });
}

export default runScenario;
