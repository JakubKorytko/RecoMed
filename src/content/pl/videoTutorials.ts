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
    reviewingCase: {
      title: 'Recenzja przypadku',
      description: 'Weź przypadek z kolejki, sprawdź szkic AI i zatwierdź go.',
    },
    discussions: {
      title: 'Udział w dyskusjach',
      description: 'Odpowiadaj, reaguj i zapisuj ważne dla Ciebie posty.',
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
