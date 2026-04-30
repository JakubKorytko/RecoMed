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
  reviews: (count: number) => {
    if (count === 1) return 'recenzja';
    if (count < 5) return 'recenzje';
    return 'recenzji';
  },
} as const;

export default common;
