import type { Page } from 'playwright';

// The least time a result stays on screen after an action.
const RESULT_MS = 2200;

/** How long a screen stays up. A check run skips these pauses. */
class Timing {
  readonly trace: string[] = [];

  private readonly started = Date.now();
  private readUntil = 0;
  private actedAt = 0;

  constructor(
    private readonly page: Page,
    readonly recording: boolean,
  ) {}

  async pause(ms: number) {
    if (this.recording) await this.page.waitForTimeout(ms);
  }

  // With a caption up, holds the screen until it was readable and the last result was seen.
  async settle() {
    const left =
      Math.max(this.readUntil, this.actedAt + RESULT_MS) - Date.now();
    if (this.readUntil && left > 0) await this.pause(left);
  }

  /** Keeps the screen up for at least this long from now. */
  holdFor(ms: number) {
    this.readUntil = Date.now() + ms;
  }

  release() {
    this.readUntil = 0;
  }

  /** The delay moves the result later, to keep it up for longer. */
  acted(delayMs = 0) {
    this.actedAt = Date.now() + delayMs;
  }

  note(what: string) {
    const seconds = ((Date.now() - this.started) / 1000).toFixed(1);
    this.trace.push(`${seconds}s ${what}`);
  }
}

export default Timing;
