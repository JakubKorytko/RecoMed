const videoTutorials = {
  title: 'Filmy instruktażowe',
  items: {
    gettingStarted: {
      title: 'Pierwsze kroki',
      description: 'Przegląd aplikacji i ustawienie profilu.',
    },
    postingCase: {
      title: 'Dodawanie przypadku',
      description: 'Opisz przypadek, dodaj obrazy i zapytaj społeczność.',
    },
    discussions: {
      title: 'Udział w dyskusjach',
      description: 'Odpowiadaj, reaguj i obserwuj ważne dla Ciebie tematy.',
    },
    drugTools: {
      title: 'Leki i sprawdzanie interakcji',
      description: 'Znajdź ulotkę leku i sprawdź interakcje między lekami.',
    },
    messagesAndProfile: {
      title: 'Wiadomości i profil',
      description:
        'Rozmawiaj z kolegami, wysyłaj pliki i zarządzaj prywatnością.',
    },
  },
} as const;

export default videoTutorials;
