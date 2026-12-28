import { PHONE_WIDTH, SCREEN, TIMEOUT_MS } from './config';
import type { Locator, Page } from 'playwright';

// The pointer glides in steps of this length, with a minimum for short hops.
const PIXELS_PER_STEP = 16;
const MIN_STEPS = 18;
const TOP_MARGIN = 60;
const SCROLL_MS = 700;
const STILL_CHECKS = 20;
const STILL_INTERVAL_MS = 120;

/** The drawn pointer and the spotlight around its target. */
class Cursor {
  private x: number;
  private y: number;
  private pinned = false;

  constructor(
    private readonly page: Page,
    private readonly record: boolean,
  ) {
    const size = page.viewportSize() ?? { width: 0, height: 0 };
    this.x = size.width / 2;
    this.y = size.height / 2;
  }

  async highlight(target: Locator) {
    await this.moveTo(target);
    if (this.record) await this.spotlight(await target.boundingBox());
  }

  /** True while a highlight left on screen has not had its reading time. */
  get isPinned() {
    return this.pinned;
  }

  pin() {
    this.pinned = true;
  }

  async clear() {
    this.pinned = false;
    if (this.record) await this.spotlight(null);
  }

  private async spotlight(
    box: { x: number; y: number; width: number; height: number } | null,
  ) {
    await this.page.evaluate((value) => window.tutorial!.spotlight(value), box);
  }

  private async moveTo(target: Locator) {
    await this.reveal(target);
    const box = this.record ? await target.boundingBox() : null;
    if (!box) return;

    const nextX = box.x + box.width / 2;
    const nextY = box.y + box.height / 2;
    const distance = Math.hypot(nextX - this.x, nextY - this.y);
    const steps = Math.max(MIN_STEPS, Math.round(distance / PIXELS_PER_STEP));

    await this.page.mouse.move(nextX, nextY, { steps });
    this.x = nextX;
    this.y = nextY;
  }

  private async reveal(target: Locator) {
    await target.waitFor({ state: 'visible', timeout: TIMEOUT_MS });
    await this.scrollIntoView(target);
    if (this.record) await this.waitUntilStill(target);
  }

  // The target has to be clear of the caption at the bottom.
  private async scrollIntoView(target: Locator) {
    const scrolled = await target.evaluate(
      (element, margins) => {
        const box = element.getBoundingClientRect();
        const bottomMargin =
          window.innerWidth < margins.phoneWidth ? margins.phone : margins.wide;
        const inRow = box.left >= 0 && box.right <= window.innerWidth;
        const inView =
          box.top >= margins.top &&
          box.bottom <= window.innerHeight - bottomMargin;
        if (inView && inRow) return false;

        element.scrollIntoView({
          block: inView ? 'nearest' : 'center',
          inline: inRow ? 'nearest' : 'center',
          behavior: 'smooth',
        });
        return true;
      },
      {
        top: TOP_MARGIN,
        phoneWidth: PHONE_WIDTH,
        phone: SCREEN.phone.revealMargin,
        wide: SCREEN.wide.revealMargin,
      },
    );

    if (scrolled) await this.page.waitForTimeout(SCROLL_MS);
  }

  // Screens slide in, so two equal boxes in a row mean the target has settled.
  private async waitUntilStill(target: Locator) {
    let last = '';
    for (let i = 0; i < STILL_CHECKS; i += 1) {
      const box = JSON.stringify(await target.boundingBox());
      if (box === last) return;
      last = box;
      await this.page.waitForTimeout(STILL_INTERVAL_MS);
    }

    console.warn(
      'A target kept moving; the pointer goes to its last position.',
    );
  }
}

export default Cursor;
