import defineScenario from '#tutorials/lib/defineScenario';
import PAUSE from '#tutorials/lib/pauses';
import type Tutorial from '#tutorials/lib/Tutorial';
import type { Layout } from '#tutorials/lib/types';

// Names come from a live drug database, so match on how they start.
const DRUG = 'Metformin';
const startsWith = (name: string) => new RegExp(`^${name}`, 'i');

async function pickDrug(app: Tutorial, name: string) {
  await app.type(
    app.find.placeholder('interactionChecker.searchPlaceholder'),
    name,
  );
  await app.click(app.find.text(startsWith(`${name} `)));
}

const en = {
  title: 'Drug lookup and interaction checker',
  search: 'Drug Lookup: search any medication by name',
  label: 'Each result opens its official DailyMed label',
  categories: 'Not sure of the name? Browse by category',
  checker: 'The Interaction Checker takes up to 5 medications',
  check: 'Run a quick AI check on the pair',
  severity: 'Findings are ranked by severity. Verify before acting',
};

type Copy = typeof en;

const pl: Copy = {
  title: 'Leki i sprawdzanie interakcji',
  search: 'Wyszukiwarka leków: znajdź lek po nazwie',
  label: 'Każdy wynik otwiera oficjalną ulotkę DailyMed',
  categories: 'Nie pamiętasz nazwy? Przeglądaj kategorie',
  checker: 'Sprawdzanie interakcji przyjmuje do 5 leków',
  check: 'Uruchom szybkie sprawdzenie AI',
  severity: 'Wyniki są ułożone od najpoważniejszych. Zweryfikuj przed decyzją',
};

async function lookUpDrug(app: Tutorial, copy: Copy) {
  const search = app.find.placeholder('drugLookup.searchPlaceholder');

  await app.captions.say(copy.search);
  await app.click(app.find.uiText('home.drugLookup'));
  await app.type(search, DRUG);

  // A result opens DailyMed in a new tab, which a recording cannot follow.
  await app.captions.say(copy.label);
  await app.highlight(app.find.text(startsWith(`${DRUG} `)));

  await app.captions.say(copy.categories);
  await app.click(search);
  await app.page.keyboard.press('Control+A');
  await app.page.keyboard.press('Backspace');
  await app.click(app.find.uiText('drugLookup.categories.diabetes'));
  await app.waitFor(app.find.text('Glipizide'));
  await app.pause(PAUSE.result);
}

async function checkInteractions(app: Tutorial, copy: Copy, layout: Layout) {
  await app.captions.say(copy.checker);
  // Only the wide Home keeps the checker card next to the lookup.
  if (layout === 'wide') {
    await app.click(app.find.uiText('drugLookup.interactionChecker.button'));
  } else {
    await app.open('/tools/interaction-checker');
  }
  await pickDrug(app, 'Warfarin');
  await pickDrug(app, 'Aspirin');

  await app.captions.say(copy.check);
  await app.click(app.find.uiText('interactionChecker.checkInteractions'));
  await app.waitFor(
    app.find.text(
      new RegExp(`^${app.find.translate('interactionChecker.results')}$`, 'i'),
    ),
  );

  await app.captions.say(copy.severity);
  // The model decides the levels, so point at one that has findings.
  for (const level of ['severe', 'moderate', 'mild'] as const) {
    const name = app.find.translate(`interactionChecker.severity.${level}`);
    const summary = app.find.text(new RegExp(`^${name}$`, 'i'));
    const counted = await summary.locator('..').innerText();
    if (!counted.startsWith('0')) {
      await app.highlight(summary);
      break;
    }
  }
  // The findings are long, so they stay up to be read.
  await app.pause(PAUSE.findings);
}

export default defineScenario({
  copy: { en, pl },
  async steps(app, copy, layout) {
    await lookUpDrug(app, copy);
    await checkInteractions(app, copy, layout);
  },
});
