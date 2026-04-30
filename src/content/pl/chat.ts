import { merge } from '@src/content/helpers';

const chat = {
  title: 'Czat',
  loadingConversation: 'Ładowanie konwersacji...',
  conversationNotFound: 'Konwersacja nie znaleziona',
  online: 'Online',
  offline: 'Offline',
  startConversation: 'Rozpocznij rozmowę, wysyłając wiadomość',
  addMessage: 'Dodaj wiadomość...',
  typeMessage: 'Napisz wiadomość...',
  sendAttachment: {
    title: 'Wyślij załącznik',
    message: 'Wybierz, co chcesz udostępnić',
    photo: 'Zdjęcie',
    document: 'Dokument',
    caseReference: 'Odnośnik do przypadku',
  },
  call: {
    title: 'Rozpocznij rozmowę',
    message: (name: string) =>
      `Czy chcesz zadzwonić do ${name || 'tego lekarza'}?`,
    voiceCall: 'Rozmowa głosowa',
    videoCall: 'Rozmowa wideo',
    calling: 'Dzwonienie...',
    connecting: (name: string) => `Łączenie z ${name}...`,
    startingVideoCall: (name: string) =>
      `Rozpoczynanie rozmowy wideo z ${name}...`,
    endCall: 'Zakończ rozmowę',
  },
  options: {
    title: 'Opcje czatu',
    message: 'Co chcesz zrobić?',
    viewProfile: 'Zobacz profil',
    muteNotifications: 'Wycisz powiadomienia',
    clearChat: 'Wyczyść czat',
  },
  notificationsMuted: {
    title: 'Powiadomienia wyciszone',
    message: 'Nie będziesz już otrzymywać powiadomień z tej konwersacji.',
  },
  clearChat: {
    title: 'Wyczyścić czat?',
    message: merge(
      'Spowoduje to usunięcie wszystkich wiadomości w tej konwersacji.',
      'Tej akcji nie można cofnąć.',
    ),
    clear: 'Wyczyść',
  },
  attachmentsNotAvailable: 'Przesyłanie załączników nie jest jeszcze dostępne.',
  callsNotAvailable: 'Połączenia nie są jeszcze dostępne w tej wersji.',
  actionFailedTitle: 'Akcja nieudana',
  actionFailedMessage: 'Nie udało się wykonać tej akcji. Spróbuj ponownie.',
  muteNotAvailable: 'Wyciszanie powiadomień nie jest jeszcze dostępne.',
  clearChatNotAvailable: 'Czyszczenie czatu nie jest jeszcze dostępne.',
  messages: {
    title: 'Wiadomości',
    loadingMessages: 'Ładowanie wiadomości...',
    unreadCount: (count: number) =>
      `${count} nieprzeczytana${count > 1 ? 'e' : ''}`,
    allCaughtUp: 'Wszystkie przeczytane',
    searchConversations: 'Szukaj rozmów...',
    onlineNow: 'Online Teraz',
    newMessage: 'Nowa wiadomość',
    searchPhysicians: 'Szukaj lekarzy...',
    noPhysiciansFound: 'Nie znaleziono lekarzy',
    conversations: 'Rozmowy',
    filterConversations: 'Filtruj rozmowy',
    showWhichConversations: 'Pokaż które rozmowy?',
    all: 'Wszystkie',
    unread: 'Nieprzeczytane',
    archived: 'Zarchiwizowane',
    noConversationsYet: 'Brak rozmów',
    noConversationsDescription:
      'Rozpocznij rozmowę z kolegą, aby współpracować przy przypadkach',
    findColleagues: 'Znajdź kolegów',
  },
} as const;

export default chat;
