import { getContent } from '@src/content';
import type { Locator, Page } from 'playwright';
import type {
  ContentMethodParams,
  ContentPath,
  Language,
} from '@src/content/types';

type Path = ContentPath<'en'>;

/** Finds what is on screen. Interface text is looked up by its `src/content` key. */
class Finder {
  constructor(
    private readonly page: Page,
    private readonly lang: Language,
  ) {}

  /** Interface text as the app words it in the recorded language. */
  translate<P extends Path>(path: P, ...args: ContentMethodParams<P>) {
    return String(getContent(this.lang, path, ...args));
  }

  uiText<P extends Path>(path: P, ...args: ContentMethodParams<P>) {
    return this.text(this.translate(path, ...args));
  }

  label<P extends Path>(path: P, ...args: ContentMethodParams<P>) {
    const value = this.translate(path, ...args);
    return this.visible(this.page.getByLabel(value, { exact: true }));
  }

  placeholder<P extends Path>(path: P, ...args: ContentMethodParams<P>) {
    const value = this.translate(path, ...args);
    return this.visible(this.page.getByPlaceholder(value));
  }

  /** For text that is not from the interface, such as names in the demo data. */
  text(value: string | RegExp) {
    return this.visible(this.page.getByText(value, { exact: true }));
  }

  textContaining(value: string) {
    return this.visible(this.page.getByText(value));
  }

  likeButton() {
    const name = new RegExp(`^${this.translate('common.like')}, `);
    return this.visible(this.page.getByLabel(name));
  }

  /** The age field of the case form is its only numeric input. */
  ageInput() {
    return this.visible(this.page.locator('input[inputmode="numeric"]'));
  }

  /** The first switch on the profile screen. */
  themeSwitch() {
    return this.visible(this.page.locator('[role="switch"]'));
  }

  /** The first switch on the privacy screen. */
  onlineStatusSwitch() {
    return this.visible(this.page.locator('[role="switch"]'));
  }

  /** The case form's third switch: the patient cannot be identified. */
  anonymizedSwitch() {
    const switches = this.page.locator('[role="switch"]');
    return switches.filter({ visible: true }).nth(2);
  }

  // Stacked screens stay mounted, so only visible matches count.
  private visible(locator: Locator) {
    return locator.filter({ visible: true }).first();
  }
}

export default Finder;
