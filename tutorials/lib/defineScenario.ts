import type Tutorial from './Tutorial';
import type { Layout, Scenario } from './types';

interface Definition<T> {
  fromLogin?: boolean;
  /** Text the viewer reads or sees typed; a line missing in Polish fails the type check. */
  copy: { en: T; pl: NoInfer<T> };
  steps: (app: Tutorial, copy: T, layout: Layout) => Promise<void>;
}

const defineScenario = <T extends { title: string }>({
  fromLogin = false,
  copy,
  steps,
}: Definition<T>): Scenario => ({
  fromLogin,
  title: (lang) => copy[lang].title,
  play: (app, layout) => steps(app, copy[app.lang], layout),
});

export default defineScenario;
