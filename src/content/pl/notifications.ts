const notifications = {
  title: 'Powiadomienia',
  unreadNotification: (count: number) =>
    `${count} nieprzeczytane powiadomienie${count > 1 ? 'i' : ''}`,
  markAllAsRead: 'Oznacz wszystkie jako przeczytane',
  emptyTitle: 'Brak powiadomień',
  emptyDescription:
    'Nie masz żadnych powiadomień. Będziemy informować Cię, kiedy pojawią się nowe.',
} as const;

export default notifications;
