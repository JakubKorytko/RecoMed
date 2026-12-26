import defineScenario from '#tutorials/lib/defineScenario';
import PAUSE from '#tutorials/lib/pauses';
import type Tutorial from '#tutorials/lib/Tutorial';

const en = {
  title: 'Posting a case',
  start: 'Start a case from Home, or from the Cases tab',
  history: 'A short title, then the history in your own words',
  patient: 'Age, gender and symptoms. Tap all that apply',
  custom: 'Not on the list? Add your own symptom',
  images: 'Attach images, for example an ECG',
  confirm: 'Required: confirm the patient cannot be identified',
  submit: 'Submit, and colleagues can comment and suggest next steps',
  reviewer: 'Choose who reviews your case',
  caseTitle: 'Palpitations after a new inhaler',
  description:
    'Intermittent palpitations for a week, started after switching inhalers.',
  symptom: 'palpitations',
};

type Copy = typeof en;

const pl: Copy = {
  title: 'Dodawanie przypadku',
  start: 'Przypadek dodasz ze strony głównej albo z zakładki Przypadki',
  history: 'Krótki tytuł, potem historia własnymi słowami',
  patient: 'Wiek, płeć i objawy. Zaznacz wszystkie pasujące',
  custom: 'Nie ma na liście? Dodaj własny objaw',
  images: 'Dołącz obrazy, na przykład EKG',
  confirm: 'Wymagane: potwierdź, że pacjenta nie da się zidentyfikować',
  submit: 'Po wysłaniu inni mogą komentować i proponować dalsze kroki',
  reviewer: 'Wybierz, kto zrecenzuje Twój przypadek',
  caseTitle: 'Kołatanie serca po nowym inhalatorze',
  description: 'Od tygodnia napadowe kołatanie serca, od zmiany inhalatora.',
  symptom: 'kołatanie serca',
};

async function openForm(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.start);
  await app.highlightEach(app.find.uiText('home.newCase'));
  await app.click(app.find.uiText('common.cases'));
  await app.click(app.find.label('cases.new.title'));
}

async function fillHistory(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.history);
  await app.type(
    app.find.placeholder('cases.new.caseTitlePlaceholder'),
    copy.caseTitle,
  );
  await app.type(
    app.find.placeholder('cases.new.descriptionPlaceholder'),
    copy.description,
  );
}

async function describePatient(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.patient);
  await app.type(app.find.ageInput(), '54');
  await app.click(app.find.uiText('cases.new.female'));
  await app.click(app.find.uiText('cases.new.symptomSuggestions.fatigue'));
  await app.click(app.find.uiText('cases.new.symptomSuggestions.dizziness'));

  await app.captions.say(copy.custom);
  await app.type(
    app.find.placeholder('cases.new.addCustomSymptom'),
    copy.symptom,
  );
  await app.page.keyboard.press('Enter');
  await app.highlight(app.find.text(copy.symptom));
}

async function attachAndSubmit(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.images);
  await app.upload(app.find.uiText('cases.new.tapToUploadImages'), 'ecg.png');

  await app.captions.say(copy.confirm);
  await app.click(app.find.anonymizedSwitch());

  await app.captions.say(copy.submit);
  await app.click(app.find.uiText('cases.new.submitCase'));
  await app.waitFor(app.find.text(copy.caseTitle));
  await app.pause(PAUSE.screenChange);
}

async function chooseReviewer(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.reviewer);
  await app.click(app.find.uiText('cases.participants.choose'));
  await app.click(app.find.text('James Park'));
  await app.waitFor(app.find.text('James Park'));
  // The finished case is the point of the video, so it stays up a little longer.
  await app.pause(PAUSE.finishedCase);
}

export default defineScenario({
  copy: { en, pl },
  async steps(app, copy) {
    await openForm(app, copy);
    await fillHistory(app, copy);
    await describePatient(app, copy);
    await attachAndSubmit(app, copy);
    await chooseReviewer(app, copy);
  },
});
