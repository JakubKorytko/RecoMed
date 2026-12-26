import { plural } from '@src/content/pl/helpers';

const notifications = {
  title: 'Powiadomienia',
  unreadNotification: (count: number) => {
    const word = plural(count, {
      one: 'nieprzeczytane powiadomienie',
      few: 'nieprzeczytane powiadomienia',
      many: 'nieprzeczytanych powiadomień',
    });
    return `${count} ${word}`;
  },
  titles: {
    caseComment: 'Nowy komentarz do przypadku',
    caseCommentReply: 'Nowa odpowiedź na komentarz',
    discussionReply: 'Nowa odpowiedź w dyskusji',
    mention: 'Wspomniano o Tobie',
    newMessage: 'Nowa wiadomość',
    recommendationApproved: 'Rekomendacja zatwierdzona',
    recommendationOverridden: 'Rekomendacja zmieniona',
    caseReopened: 'Zmieniono zatwierdzony przypadek',
    reviewRequested: 'Prośba o recenzję',
    reportCreated: 'Nowe zgłoszenie',
    aiExportReady: 'Eksport AI jest gotowy',
  },
  followedCase: (name: string) => `Nowy przypadek od: ${name}`,
  followedDiscussion: (name: string) => `Nowa dyskusja od: ${name}`,
  reports: {
    case: 'Zgłoszenie przypadku czeka na sprawdzenie',
    discussion: 'Zgłoszenie dyskusji czeka na sprawdzenie',
    case_comment: 'Zgłoszenie komentarza czeka na sprawdzenie',
    discussion_reply: 'Zgłoszenie odpowiedzi czeka na sprawdzenie',
    profile: 'Zgłoszenie profilu czeka na sprawdzenie',
    message: 'Zgłoszenie wiadomości czeka na sprawdzenie',
  },
  exportReady: (job: number) => `Eksport ${job} jest gotowy`,
  attachment: 'Wysłano załącznik',
  markAllAsRead: 'Oznacz wszystkie jako przeczytane',
  emptyTitle: 'Brak powiadomień',
  emptyDescription:
    'Jesteś na bieżąco! Poinformujemy Cię, gdy pojawi się aktywność.',
} as const;

export default notifications;
