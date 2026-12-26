import defineScenario from '#tutorials/lib/defineScenario';
import { enterDemo } from '#tutorials/lib/demo';
import PAUSE from '#tutorials/lib/pauses';
import { openPrivacy, PRIVACY_CAPTION } from '#tutorials/lib/privacy';
import type Tutorial from '#tutorials/lib/Tutorial';
import type { Layout } from '#tutorials/lib/types';

const en = {
  title: 'Getting started',
  account: 'Sign up, sign in, or just try a demo account',
  ask: 'Start a case or a discussion to ask colleagues for input',
  lookup: 'Drug Lookup shows the official label of a medication',
  checker: 'Interaction Checker: a quick AI check of up to 5 medications',
  cases: 'Open a case to read it, like it and join the discussion',
  chat: 'Messages arrive in real time, and you can send files too',
  profile: 'Fill in your profile so colleagues know who is answering',
  verification: 'Verification: a moderator checks your credentials',
  theme: 'Prefer a light screen? Switch the theme or language here',
  admin: 'Demo only: open a second window as an admin to try moderation',
  message: 'Happy to help with that case.',
  bio: 'Happy to consult on complex cases.',
};

type Copy = typeof en;

const pl: Copy = {
  title: 'Pierwsze kroki',
  account: 'Załóż konto, zaloguj się albo wypróbuj konto demo',
  ask: 'Dodaj przypadek lub dyskusję i zapytaj innych lekarzy o zdanie',
  lookup: 'Wyszukiwarka leków prowadzi do oficjalnej ulotki',
  checker: 'Interakcje: szybkie sprawdzenie AI do 5 leków',
  cases: 'Otwórz przypadek, polub go i dołącz do dyskusji',
  chat: 'Czat działa w czasie rzeczywistym, możesz też wysyłać pliki',
  profile: 'Uzupełnij profil, żeby inni wiedzieli, kto odpowiada',
  verification: 'Weryfikacja: moderator sprawdza Twoje uprawnienia',
  theme: 'Wolisz jasny ekran? Tu zmienisz motyw i język',
  admin: 'Tylko w demo: otwórz drugie okno jako admin i sprawdź moderację',
  message: 'Chętnie pomogę przy tym przypadku.',
  bio: 'Chętnie skonsultuję trudne przypadki.',
};

async function signIn(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.account);
  await app.highlightEach(
    app.find.uiText('login.createAccount'),
    app.find.uiText('login.signIn'),
    app.find.uiText('demo.enterAsDoctor'),
  );
  await enterDemo(app);
  await app.pause(PAUSE.screenChange);
  await app.captions.hideNow();
}

async function showHome(app: Tutorial, copy: Copy, layout: Layout) {
  await app.captions.say(copy.ask);
  await app.highlightEach(
    app.find.uiText('home.newCase'),
    app.find.uiText('home.startDiscussion'),
  );

  await app.captions.say(copy.lookup);
  await app.highlight(app.find.uiText('home.drugLookup'));

  // The narrow Home has no Interaction Checker card.
  if (layout === 'wide') {
    await app.captions.say(copy.checker);
    await app.highlight(
      app.find.uiText('drugLookup.interactionChecker.button'),
    );
  }
}

async function openCase(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.cases);
  await app.click(app.find.uiText('common.cases'));
  await app.click(
    app.find.text('Complex heart failure with multiple comorbidities'),
  );
  await app.click(app.find.likeButton());
  await app.highlightEach(app.find.placeholder('cases.addComment'));
}

async function sendMessage(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.chat);
  await app.click(app.find.uiText('common.messages'));
  await app.click(app.find.text('David Kim'));
  await app.type(app.find.placeholder('chat.typeMessage'), copy.message);
  await app.click(app.find.label('chat.a11y.send'));
  await app.highlightEach(app.find.label('chat.a11y.attach'));
}

async function editProfile(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.profile);
  await app.click(app.find.uiText('common.profile'));
  await app.click(app.find.uiText('profile.menuItems.editProfile'));
  await app.click(app.find.placeholder('profile.edit.writeBio'));
  await app.page.keyboard.press('Control+End');
  await app.typeFocused(` ${copy.bio}`);
  await app.click(app.find.uiText('profile.edit.saveChanges'));
  await app.waitFor(app.find.textContaining(copy.bio));

  await app.captions.say(copy.verification);
  await app.highlight(app.find.uiText('profile.menuItems.verification'));
}

async function showSettings(app: Tutorial, copy: Copy) {
  await app.captions.say(PRIVACY_CAPTION[app.lang]);
  await openPrivacy(app);
  await app.highlight(app.find.uiText('privacyAndSecurity.allowMessages'));
  await app.open('/profile');

  await app.captions.say(copy.theme);
  await app.click(app.find.uiText('profile.menuItems.theme'));
  await app.click(app.find.uiText('profile.themeSelection.light'));
  await app.highlight(app.find.uiText('profile.menuItems.language'));

  await app.captions.say(copy.admin);
  await app.highlight(app.find.uiText('demo.openAsAdmin'));
}

export default defineScenario({
  fromLogin: true,
  copy: { en, pl },
  async steps(app, copy, layout) {
    await signIn(app, copy);
    await showHome(app, copy, layout);
    await openCase(app, copy);
    await sendMessage(app, copy);
    await editProfile(app, copy);
    await showSettings(app, copy);
  },
});
