import { plural } from '@src/content/pl/helpers';
import type { APITypes } from '@api';

const common = {
  home: 'Główna',
  community: 'Społeczność',
  cases: 'Przypadki',
  messages: 'Wiadomości',
  profile: 'Profil',
  like: 'Polub',
  latest: 'Najnowsze',
  you: 'Ty',
  diagnosis: 'Diagnoza',
  ok: 'OK',
  crash: {
    title: 'Coś poszło nie tak',
    message: 'Nie udało się wyświetlić tego ekranu.',
  },
  cancel: 'Anuluj',
  showPassword: 'Pokaż hasło',
  hidePassword: 'Ukryj hasło',
  notAvailable: 'brak',
  confirm: 'Potwierdź',
  error: 'Błąd',
  submit: 'Prześlij',
  submitting: 'Przesyłanie...',
  missingInformation: 'Brakujące informacje',
  title: 'Tytuł',
  category: 'Kategoria',
  tags: 'Tagi',
  all: 'Wszystkie',
  reply: 'Odpowiedź',
  loading: 'Ładowanie...',
  save: 'Zapisz',
  saving: 'Zapisywanie...',
  update: 'Aktualizuj',
  accountSecurity: 'Bezpieczeństwo konta',
  currentPassword: 'Obecne hasło',
  newPassword: 'Nowe hasło',
  confirmPassword: 'Potwierdź hasło',
  updatePassword: 'Zaktualizuj hasło',
  passwordChangedTitle: 'Hasło zmienione',
  passwordChangedMessage:
    'Twoje hasło zostało zaktualizowane. Zaloguj się ponownie.',
  accountDeletedTitle: 'Konto usunięte',
  accountDeletedMessage: 'Twoje konto zostało pomyślnie usunięte.',
  resetPassword: 'Zresetuj hasło',
  forgotPassword: 'Nie pamiętasz hasła?',
  resetPasswordTitle: 'Resetowanie hasła',
  resetPasswordMessage:
    'Wpisz swój adres e-mail, a wyślemy Ci link do resetu hasła.',
  resetLinkSentTitle: 'Link resetujący wysłany',
  resetLinkSentMessage:
    'Jeśli ten e-mail istnieje w naszym systemie, wkrótce otrzymasz instrukcje resetowania hasła.',
  sendResetLink: 'Wyślij link resetujący',
  emailAddress: 'Adres e-mail',
  resetPasswordConfirmTitle: 'Utwórz nowe hasło',
  resetPasswordNewPasswordRequired: 'Nowe hasło jest wymagane.',
  resetPasswordConfirmPasswordRequired: 'Potwierdź swoje nowe hasło.',
  resetPasswordPasswordsDoNotMatch: 'Hasła nie są zgodne.',
  resetPasswordFailed: 'Nie udało się zresetować hasła. Spróbuj ponownie.',
  resetPasswordInvalidLink:
    'Ten link do resetowania hasła jest nieprawidłowy lub wygasł.',
  takePhoto: 'Zrób zdjęcie',
  chooseFromLibrary: 'Wybierz z biblioteki',
  removePhoto: 'Usuń zdjęcie',
  uploading: 'Przesyłanie...',
  queued: 'W kolejce do przesłania',
  download: 'Pobierz',
  dropImages: 'Upuść obrazy, aby je dodać',
  imagesOnly: 'Można tu przesłać tylko pliki graficzne.',
  uploadFailedTitle: 'Nie udało się przesłać',
  uploadFailedMessage: 'Nie można przesłać pliku. Spróbuj ponownie.',
  fileTooLarge: (megabytes: number) => `Pliki mogą mieć do ${megabytes} MB.`,
  unreadableImage: 'Nie można odczytać tego zdjęcia. Wybierz inny plik.',
  offlineTitle: 'Brak połączenia',
  offlineMessage:
    'Jesteś teraz offline. Sprawdź połączenie i spróbuj ponownie.',
  retry: 'Spróbuj ponownie',
  requestFailedTitle: 'Nie udało się wczytać',
  requestFailedMessage:
    'Coś poszło nie tak podczas wczytywania tej treści. Spróbuj ponownie.',
  blockedContentTitle: 'Treść zablokowana',
  blockedContentMessage:
    'Ta treść jest niedostępna, ponieważ zablokowałeś tego użytkownika albo on zablokował Ciebie.',
  bannedProfileTitle: 'Profil niedostępny',
  bannedProfileMessage:
    'Ten profil jest niedostępny, ponieważ konto zostało zablokowane.',
  deletedCaseTitle: 'Przypadek usunięty',
  deletedCaseMessage:
    'Ten przypadek został usunięty lub nie jest już dostępny.',
  deletedDiscussionTitle: 'Dyskusja usunięta',
  deletedDiscussionMessage:
    'Ta dyskusja została usunięta lub nie jest już dostępna.',
  comingSoonTitle: 'Wkrótce',
  comingSoonMessage: 'Ta akcja nie jest jeszcze dostępna.',
  pageNotFoundTitle: 'Strona nie znaleziona',
  pageNotFoundMessage:
    'Strona, której szukasz, nie istnieje albo została przeniesiona.',
  goHome: 'Przejdź na stronę główną',
  goBack: 'Wróć',
  reportContent: 'Zgłoś treść',
  selectReason: 'Wybierz powód',
  submitReport: 'Wyślij zgłoszenie',
  optional: 'Opcjonalne',
  additionalDetailsOptional: 'Dodatkowe szczegóły (opcjonalnie)',
  reportSubmitted: 'Zgłoszenie wysłane',
  reportSubmittedMessage:
    'Dziękujemy za pomoc w utrzymaniu bezpieczeństwa społeczności. Sprawdzimy to zgłoszenie.',
  actionFailedTitle: 'Nie udało się',
  actionFailedMessage: 'Nie udało się wykonać tej akcji.',
  reportActionFailedMessage:
    'Zgłoszenie wysłano, ale nie udało się usunąć treści lub zablokować autora.',
  reportFailedTitle: 'Nie udało się wysłać zgłoszenia',
  reportFailedMessage: 'Nie można wysłać zgłoszenia. Spróbuj ponownie.',
  reportReasons: {
    spam: 'Spam',
    harassment: 'Nękanie',
    misinformation: 'Dezinformacja medyczna',
    privacy: 'Naruszenie prywatności',
    other: 'Inne',
  },
  reviews: (count: number) => {
    if (count === 1) return 'recenzja';
    if (count < 5) return 'recenzje';
    return 'recenzji';
  },
  username: 'Nazwa użytkownika',
  email: 'Email',
  password: 'Hasło',
  close: 'Zamknij',
  override: 'Nadpisz',
  unknown: 'Nieznany',
  patientAge: (age: number) => {
    const word = plural(age, { one: 'rok', few: 'lata', many: 'lat' });
    return `${age} ${word}`;
  },
  gender: (g: APITypes.Cases.PatientGender) => {
    switch (g) {
      case 'male':
        return 'mężczyzna';
      case 'female':
        return 'kobieta';
      default:
        return 'inna';
    }
  },
  medicalImages: (count: number) => {
    const word = plural(count, {
      one: 'zdjęcie medyczne',
      few: 'zdjęcia medyczne',
      many: 'zdjęć medycznych',
    });
    return `${count} ${word}`;
  },
  delete: 'Usuń',
  edited: 'Edytowano',
  editedShowHistory: 'Edytowano - pokaż historię',
  editHistory: 'Historia zmian',
  historyBefore: (field: string) => `${field} (przed)`,
  historyAfter: (field: string) => `${field} (po)`,
  yes: 'Tak',
  no: 'Nie',
  historyFields: {
    title: 'Tytuł',
    description: 'Opis',
    patientAge: 'Wiek pacjenta',
    patientGender: 'Płeć pacjenta',
    diagnosis: 'Diagnoza',
    proposedTreatment: 'Proponowane leczenie',
    symptoms: 'Objawy',
    currentMedications: 'Przyjmowane leki',
    tags: 'Tagi',
    status: 'Status',
    consentToShare: 'Zgoda na udostępnienie',
    isDeidentified: 'Zanonimizowany',
    isUrgent: 'Pilne',
    content: 'Treść',
    category: 'Kategoria',
  },
} as const;

export default common;
