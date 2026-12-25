import defineScenario from '#tutorials/lib/defineScenario';
import PAUSE from '#tutorials/lib/pauses';
import type Tutorial from '#tutorials/lib/Tutorial';

// Titles that come from the demo data stay English in both languages.
const TOPIC =
  'SGLT2 inhibitors in non-diabetic heart failure - your experience?';

const en = {
  title: 'Joining discussions',
  start: 'Start a discussion from Home, or join one in Community',
  filter: 'Narrow the list down by topic',
  like: 'Like the post, or save it for later',
  replies: 'Open the replies under a comment',
  answer: 'Reply answers that person, not just the thread',
  saved: 'Everything you saved is in your Profile',
  reply: 'We start low and recheck kidney function after two weeks.',
};

type Copy = typeof en;

const pl: Copy = {
  title: 'Udział w dyskusjach',
  start: 'Dyskusję założysz na głównej, do innych dołączysz w Społeczności',
  filter: 'Zawęź listę do tematu',
  like: 'Polub post albo zapisz na później',
  replies: 'Rozwiń odpowiedzi pod komentarzem',
  answer: 'Odpowiedź trafia do konkretnej osoby, nie tylko do wątku',
  saved: 'Zapisane posty znajdziesz w zakładce Profil',
  reply: 'Zaczynamy od małej dawki i po dwóch tygodniach kontrolujemy nerki.',
};

async function findDiscussion(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.start);
  await app.highlightEach(app.find.uiText('discussions.startDiscussion'));
  await app.click(app.find.uiText('common.community'));

  await app.captions.say(copy.filter);
  await app.highlightEach(
    app.find.uiText('discussions.categories.drugInteraction'),
    app.find.uiText('discussions.categories.diagnosis'),
    app.find.uiText('discussions.categories.treatment'),
  );
  await app.click(app.find.text(TOPIC));
}

async function reactToPost(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.like);
  await app.click(app.find.likeButton());
  await app.click(app.find.label('savedPosts.save'));

  await app.captions.say(copy.replies);
  await app.click(app.find.label('discussions.showRepliesWithCount', 2));

  await app.captions.say(copy.answer);
  await app.click(app.find.uiText('discussions.reply'));
  await app.typeFocused(copy.reply);
  await app.click(app.find.label('discussions.sendReply'));
  await app.waitFor(app.find.text(copy.reply));
  await app.pause(PAUSE.newText);
}

async function showSaved(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.saved);
  await app.click(app.find.uiText('common.profile'));
  await app.click(app.find.uiText('profile.menuItems.savedPosts'));
  await app.waitFor(app.find.text(TOPIC));
}

export default defineScenario({
  copy: { en, pl },
  async steps(app, copy) {
    await findDiscussion(app, copy);
    await reactToPost(app, copy);
    await showSaved(app, copy);
  },
});
