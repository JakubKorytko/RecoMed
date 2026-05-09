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
  markAllAsRead: 'Oznacz wszystkie jako przeczytane',
  emptyTitle: 'Brak powiadomień',
  emptyDescription:
    'Jesteś na bieżąco! Poinformujemy Cię, gdy pojawi się aktywność.',
} as const;

export default notifications;
