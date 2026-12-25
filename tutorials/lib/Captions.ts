import type { Page } from 'playwright';
import type Cursor from './Cursor';
import type Timing from './Timing';

// Reading time of a caption: a moment to notice it, then time per letter.
const NOTICE_MS = 1500;
const MS_PER_CHARACTER = 45;
const ENTRY_ANIMATION_MS = 500;
const FADE_OUT_MS = 600;
const TITLE_CARD_MS = 2600;
const CARD_FADE_MS = 700;

/** The numbered caption bar and the full-screen title cards. */
class Captions {
  private step = 0;

  constructor(
    private readonly page: Page,
    private readonly timing: Timing,
    private readonly cursor: Cursor,
  ) {}

  // The action starts right after the caption; the reading time is spent on its result.
  async say(text: string) {
    if (!this.timing.recording) return;

    await this.timing.settle();
    await this.cursor.clear();

    if (text) this.step += 1;
    await this.draw(text);

    if (text) this.timing.holdFor(NOTICE_MS + text.length * MS_PER_CHARACTER);
    else this.timing.release();
    this.timing.note(`caption ${text}`);
    if (text) await this.timing.pause(ENTRY_ANIMATION_MS);
  }

  /** Removes the caption once it was read. */
  async clear() {
    await this.say('');
  }

  // Drops the caption now, for a screen that should be seen clean.
  async hideNow() {
    if (!this.timing.recording) return;

    await this.draw('');
    this.timing.release();
    await this.timing.pause(FADE_OUT_MS);
  }

  async showTitleCard(title: string, subtitle: string) {
    if (!this.timing.recording) return;

    await this.page.evaluate(
      (card) => window.tutorial!.showTitleCard(card.title, card.subtitle),
      { title, subtitle },
    );
    await this.timing.pause(TITLE_CARD_MS);
  }

  async hideTitleCard() {
    if (!this.timing.recording) return;

    await this.page.evaluate(() => window.tutorial!.hideTitleCard());
    await this.timing.pause(CARD_FADE_MS);
  }

  private async draw(text: string) {
    await this.page.evaluate(
      (caption) => window.tutorial!.showCaption(caption.text, caption.step),
      { text, step: this.step },
    );
  }
}

export default Captions;
