import defineScenario from '#tutorials/lib/defineScenario';
import PAUSE from '#tutorials/lib/pauses';
import { openPrivacy, PRIVACY_CAPTION } from '#tutorials/lib/privacy';
import type Tutorial from '#tutorials/lib/Tutorial';

const en = {
  title: 'Messages and your profile',
  open: 'Open a chat, or start a new one with any physician',
  live: 'Messages are delivered in real time',
  files: 'Share files: up to 3 per message, each up to 10 MB',
  physician: 'Open their profile to follow, block or report them',
  blocked: 'People you blocked are listed in your Profile',
  message: 'Could you look at this ECG when you have a minute?',
};

type Copy = typeof en;

const pl: Copy = {
  title: 'Wiadomości i Twój profil',
  open: 'Otwórz rozmowę albo zacznij nową z dowolnym lekarzem',
  live: 'Czat działa w czasie rzeczywistym',
  files: 'Pliki: do 3 w wiadomości, każdy do 10 MB',
  physician: 'Na profilu lekarza możesz go obserwować, zablokować lub zgłosić',
  blocked: 'Listę zablokowanych znajdziesz w zakładce Profil',
  message: 'Zerkniesz na to EKG w wolnej chwili?',
};

async function chat(app: Tutorial, copy: Copy) {
  const send = app.find.label('chat.a11y.send');

  await app.captions.say(copy.open);
  await app.click(app.find.uiText('common.messages'));
  await app.highlightEach(app.find.label('chat.messages.newMessage'));
  await app.click(app.find.text('David Kim'));

  await app.captions.say(copy.live);
  await app.type(app.find.placeholder('chat.typeMessage'), copy.message);
  await app.click(send);
  await app.waitFor(app.find.text(copy.message));

  await app.captions.say(copy.files);
  await app.upload(app.find.label('chat.a11y.attach'), 'ecg.png');
  await app.click(send);
  await app.pause(PAUSE.result);
}

async function visitPhysician(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.physician);
  // The status line in the chat header opens the physician profile.
  await app.click(app.find.uiText('chat.online'));
  await app.highlightEach(
    app.find.uiText('physician.blockUser.block'),
    app.find.uiText('physician.report'),
  );
  await app.click(app.find.uiText('physician.follow'));
  await app.pause(PAUSE.newText);
}

async function showPrivacy(app: Tutorial, copy: Copy) {
  await app.captions.say(PRIVACY_CAPTION[app.lang]);
  await app.click(app.find.uiText('common.profile'));
  await openPrivacy(app);
  await app.click(app.find.onlineStatusSwitch());
  await app.highlight(app.find.uiText('privacyAndSecurity.allowMessages'));

  await app.captions.say(copy.blocked);
  await app.open('/profile');
  await app.highlight(app.find.uiText('profile.menuItems.blockedUsers'));
}

export default defineScenario({
  copy: { en, pl },
  async steps(app, copy) {
    await chat(app, copy);
    await visitPhysician(app, copy);
    await showPrivacy(app, copy);
  },
});
