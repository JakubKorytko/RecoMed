import defineScenario from '#tutorials/lib/defineScenario';
import PAUSE from '#tutorials/lib/pauses';
import type Tutorial from '#tutorials/lib/Tutorial';

const en = {
  title: 'Reviewing a case',
  queue: 'Cases waiting for your review are under To review',
  open: 'Open a case and read the history',
  review: 'Then open the recommendation review',
  generate: 'Ask for an AI draft. It is only a suggestion',
  read: 'Read it, check the confidence and the evidence',
  approve: 'Approve it, or override it with your own plan',
};

type Copy = typeof en;

const pl: Copy = {
  title: 'Recenzja przypadku',
  queue: 'Przypadki czekające na Twoją recenzję są w Do recenzji',
  open: 'Otwórz przypadek i przeczytaj historię',
  review: 'Potem otwórz przegląd rekomendacji',
  generate: 'Poproś o szkic AI. To tylko propozycja',
  read: 'Przeczytaj, sprawdź pewność i źródła',
  approve: 'Zatwierdź albo nadpisz własnym planem',
};

async function openFromQueue(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.queue);
  await app.click(app.find.uiText('common.cases'));
  await app.click(app.find.uiText('cases.additionalFilters.doctorQueue'));

  await app.captions.say(copy.open);
  await app.click(app.find.text('Post-MI medication reconciliation'));

  await app.captions.say(copy.review);
  await app.click(app.find.uiText('recommendations.openRecommendationReview'));
}

async function approveDraft(app: Tutorial, copy: Copy) {
  await app.captions.say(copy.generate);
  await app.click(app.find.label('recommendations.generateDraft'));
  const approve = app.find.uiText('cases.approveRecommendation');
  await app.waitFor(approve);

  await app.captions.say(copy.read);
  await app.highlight(approve);

  await app.captions.say(copy.approve);
  await app.click(approve);
  await app.waitFor(app.find.uiText('recommendations.finalRecommendation'));
  // The approved recommendation is the point of the video, so it stays up a little longer.
  await app.pause(PAUSE.finishedCase);
}

export default defineScenario({
  copy: { en, pl },
  async steps(app, copy) {
    await openFromQueue(app, copy);
    await approveDraft(app, copy);
  },
});
