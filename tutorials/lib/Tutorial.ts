import path from 'path';
import Captions from './Captions';
import { TIMEOUT_MS } from './config';
import Cursor from './Cursor';
import Finder from './Finder';
import Timing from './Timing';
import type { Locator, Page } from 'playwright';
import type { Language } from '@src/content/types';

// Pauses that make a recording followable.
const HIGHLIGHT_EXTRA_MS = 800;
const EACH_MS = 1000;
const HIGHLIGHT_GAP_MS = 250;
const FIND_TARGET_MS = 900;
const AFTER_ACTION_MS = 300;
const UPLOAD_PREVIEW_MS = 900;
const MOUSE_DOWN_MS = 80;
const KEY_DELAY_MS = 45;

interface Options {
  record: boolean;
  baseUrl: string;
  lang: Language;
}

// Sample attachments the scenarios upload.
const FIXTURES = path.join(__dirname, '../fixtures');

/** What a scenario does. A check run and a recording go through the same methods. */
class Tutorial {
  readonly find: Finder;
  readonly captions: Captions;

  private readonly timing: Timing;
  private readonly cursor: Cursor;

  constructor(
    readonly page: Page,
    private readonly options: Options,
  ) {
    const { record, lang } = options;

    this.timing = new Timing(page, record);
    this.cursor = new Cursor(page, record);
    this.find = new Finder(page, lang);
    this.captions = new Captions(page, this.timing, this.cursor);
  }

  get lang() {
    return this.options.lang;
  }

  get trace() {
    return this.timing.trace;
  }

  async pause(ms: number) {
    await this.timing.pause(ms);
  }

  async waitFor(target: Locator) {
    await target.waitFor({ state: 'visible', timeout: TIMEOUT_MS });
  }

  // Shows something without pressing it; the highlight stays while the caption is read.
  async highlight(target: Locator) {
    await this.cursor.highlight(target);
    this.timing.acted(HIGHLIGHT_EXTRA_MS);
    this.cursor.pin();
  }

  // Highlights items one after another, with a short gap so each one registers.
  async highlightEach(...targets: Locator[]) {
    for (const target of targets) {
      await this.cursor.highlight(target);
      await this.pause(EACH_MS);

      await this.cursor.clear();
      await this.pause(HIGHLIGHT_GAP_MS);
    }

    this.timing.acted();
  }

  async click(target: Locator) {
    await this.finishReading();
    await this.cursor.highlight(target);
    // Long enough for a viewer to find the target before it is pressed.
    await this.pause(FIND_TARGET_MS);
    this.timing.note('click');

    // locator.click keeps the actionability checks: a covered or disabled target fails the run.
    const delay = this.options.record ? MOUSE_DOWN_MS : 0;
    await target.click({ delay, timeout: TIMEOUT_MS });

    await this.cursor.clear();
    await this.pause(AFTER_ACTION_MS);
    this.timing.acted();
  }

  /** Types into whatever has the focus. */
  async typeFocused(value: string) {
    const delay = this.options.record ? KEY_DELAY_MS : 0;
    await this.page.keyboard.type(value, { delay });

    await this.pause(AFTER_ACTION_MS);
    this.timing.acted();
  }

  async type(target: Locator, value: string) {
    await this.click(target);
    await this.typeFocused(value);
  }

  async upload(trigger: Locator, fixture: string) {
    const chooser = this.page.waitForEvent('filechooser', {
      timeout: TIMEOUT_MS,
    });
    await this.click(trigger);

    await (await chooser).setFiles(path.join(FIXTURES, fixture));
    await this.pause(UPLOAD_PREVIEW_MS);
  }

  async open(route: string) {
    // A highlight gets its reading time before the screen is left.
    if (this.cursor.isPinned) await this.finishReading();
    else await this.timing.settle();

    await this.page.goto(this.options.baseUrl + route);
  }

  private async finishReading() {
    if (!this.cursor.isPinned) return;

    await this.timing.settle();
    await this.cursor.clear();
  }
}

export default Tutorial;
