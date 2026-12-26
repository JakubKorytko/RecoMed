import { merge } from '@src/content/helpers';
import { plural } from '@src/content/pl/helpers';

const chat = {
  title: 'Czat',
  conversationNotFound: 'Nie znaleziono konwersacji',
  online: 'Online',
  offline: 'Offline',
  startConversation: 'Rozpocznij rozmowę, wysyłając wiadomość',
  addMessage: 'Dodaj wiadomość...',
  noMessagesYet: 'Brak wiadomości',
  attachmentPreview: 'Załącznik',
  typeMessage: 'Napisz wiadomość...',
  sendAttachment: {
    title: 'Wyślij załącznik',
    message: 'Wybierz, co chcesz udostępnić',
    photo: 'Zdjęcie',
    document: 'Dokument',
    caseReference: 'Odnośnik do przypadku',
  },
  options: {
    title: 'Opcje czatu',
    message: 'Co chcesz zrobić?',
    viewProfile: 'Zobacz profil',
    muteNotifications: 'Wycisz powiadomienia',
    unmuteNotifications: 'Włącz powiadomienia',
    clearChat: 'Wyczyść czat',
  },
  notificationsMuted: {
    title: 'Powiadomienia wyciszone',
    message: 'Nie będziesz już otrzymywać powiadomień z tej konwersacji.',
  },
  notificationsUnmuted: {
    title: 'Powiadomienia włączone',
    message: 'Znów będziesz otrzymywać powiadomienia z tej konwersacji.',
  },
  clearChat: {
    title: 'Wyczyścić czat?',
    message: merge(
      'Spowoduje to usunięcie wszystkich wiadomości w tej konwersacji.',
      'Tej akcji nie można cofnąć.',
    ),
    clear: 'Wyczyść',
  },
  attachmentRejectedTitle: 'Nie można dodać tego pliku',
  attachmentTooLarge: 'Pliki mogą mieć do 10 MB.',
  attachmentWrongType:
    'Można wysyłać tylko obrazy JPEG, PNG, GIF, WebP oraz pliki PDF.',
  serverUnreachable:
    'Brak połączenia z serwerem. Sprawdź połączenie i spróbuj ponownie.',
  sendRefused:
    'Wiadomość nie została wysłana. Druga osoba mogła wyłączyć wiadomości, jedna z Was zablokowała drugą albo plik został odrzucony przez kontrolę bezpieczeństwa.',
  sendUnreachable:
    'Brak połączenia z serwerem, wiadomość nie została wysłana. Sprawdź połączenie i spróbuj ponownie.',
  tooManyAttachments: 'Do jednej wiadomości możesz dodać maksymalnie 3 pliki.',
  dropToAttach: 'Upuść plik, aby go dodać',
  attachChoice: {
    title: 'Dołącz plik',
    message: 'Wybierz, skąd wziąć plik.',
    photos: 'Biblioteka zdjęć',
    files: 'Pliki (PDF lub obraz)',
  },
  actionFailedTitle: 'Akcja nieudana',
  actionFailedMessage: 'Nie udało się wykonać tej akcji. Spróbuj ponownie.',
  muteNotAvailable: 'Wyciszanie powiadomień nie jest jeszcze dostępne.',
  a11y: {
    attach: 'Dołącz plik',
    send: 'Wyślij wiadomość',
    report: 'Zgłoś użytkownika',
    moreOptions: 'Więcej opcji',
  },
  clearChatNotAvailable: 'Czyszczenie czatu nie jest jeszcze dostępne.',
  messages: {
    title: 'Wiadomości',
    unreadCount: (count: number) => {
      const word = plural(count, {
        one: 'nieprzeczytana',
        few: 'nieprzeczytane',
        many: 'nieprzeczytanych',
      });
      return `${count} ${word}`;
    },
    allCaughtUp: 'Wszystkie przeczytane',
    searchConversations: 'Szukaj rozmów...',
    onlineNow: 'Online Teraz',
    newMessage: 'Nowa wiadomość',
    searchPhysicians: 'Szukaj lekarzy...',
    noPhysiciansFound: 'Nie znaleziono lekarzy',
    conversations: 'Rozmowy',
    filterConversations: 'Filtruj rozmowy',
    showWhichConversations: 'Które rozmowy pokazać?',
    all: 'Wszystkie',
    unread: 'Nieprzeczytane',
    archived: 'Zarchiwizowane',
    noConversationsYet: 'Brak rozmów',
    noConversationsDescription:
      'Rozpocznij rozmowę ze współpracownikiem, aby wspólnie pracować nad przypadkami',
    findColleagues: 'Znajdź współpracowników',
    selectConversation: 'Wybierz rozmowę',
    selectConversationDescription: 'Wybierz rozmowę z listy albo zacznij nową',
    noMatchesFor: (query: string) => `Nic nie pasuje do "${query}"`,
    tryAdjustingSearch: 'Spróbuj dostosować swoje wyszukiwanie',
    clearSearch: 'Wyczyść wyszukiwanie',
    noUnread: 'Brak nieprzeczytanych rozmów',
    noArchived: 'Brak zarchiwizowanych rozmów',
    noUnreadDescription: 'Wszystko przeczytane',
    noArchivedDescription: 'Zarchiwizowane rozmowy pojawią się tutaj',
    showAll: 'Pokaż wszystkie rozmowy',
  },
} as const;

export default chat;
