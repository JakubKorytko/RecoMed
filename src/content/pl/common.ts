const common = {
  home: 'Strona główna',
  community: 'Społeczność',
  cases: 'Przypadki medyczne',
  messages: 'Wiadomości',
  profile: 'Profil',
  latest: 'Najnowsze',
  diagnosis: 'Diagnoza',
  ok: 'OK',
  cancel: 'Anuluj',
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
  takePhoto: 'Zrób zdjęcie',
  chooseFromLibrary: 'Wybierz z biblioteki',
  removePhoto: 'Usuń zdjęcie',
  comingSoonTitle: 'Wkrótce',
  comingSoonMessage: 'Ta akcja nie jest jeszcze dostępna.',
  reportContent: 'Zgłoś treść',
  selectReason: 'Wybierz powód',
  submitReport: 'Wyślij zgłoszenie',
  additionalDetailsOptional: 'Dodatkowe szczegóły (opcjonalnie)',
  reportSubmitted: 'Zgłoszenie wysłane',
  reportSubmittedMessage:
    'Dziękujemy za pomoc w utrzymaniu bezpieczeństwa społeczności. Sprawdzimy to zgłoszenie.',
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
} as const;

export default common;
