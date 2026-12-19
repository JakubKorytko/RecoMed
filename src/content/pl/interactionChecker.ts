import { merge } from '@src/content/helpers';

const interactionChecker = {
  title: 'Sprawdzanie interakcji leków',
  searching: 'Wyszukiwanie...',
  howToUse: {
    title: 'Jak to działa',
    message: merge(
      'Dodaj maksymalnie 5 leków, aby sprawdzić potencjalne interakcje między nimi.',
      'To szybkie sprawdzenie AI - każdą wątpliwość zweryfikuj ręcznie przed podjęciem działania. Narzędzie pokaże też ważne ostrzeżenia z etykiety, np. przeciwwskazania w ciąży.',
    ),
  },
  addMedications: 'Dodaj leki',
  searchPlaceholder: 'Szukaj leków...',
  category: 'Kategoria',
  orBrowseByCategory: 'Lub przeglądaj według kategorii',
  allMedications: 'Wszystkie leki',
  selectedMedications: (count: number, max: number) =>
    `Wybrane leki (${count}/${max})`,
  removeMedication: 'Usuń lek',
  checkInteractions: 'Szybkie sprawdzenie AI',
  checking: 'Sprawdzanie...',
  quickCheck: {
    title: 'Tylko szybkie sprawdzenie',
  },
  results: 'Wyniki',
  importantInfo: 'Ważne informacje',
  warnings: {
    title: 'Potencjalne ostrzeżenia',
    message:
      'To pojedyncze ostrzeżenia z etykiety leku i wiedzy modelu. Sprawdź je nawet wtedy, gdy nie ma interakcji między lekami.',
  },
  noInteractionsFound: {
    title: 'Nie znaleziono interakcji',
    message:
      'Nie znaleziono istotnych interakcji leków między wybranymi lekami.',
  },
  missingData: {
    title: 'Niepełne dane o interakcjach',
    message: (names: string) =>
      `Brak czytelnych danych o interakcjach dla: ${names}. Mogą istnieć inne interakcje, więc brak ostrzeżenia nie oznacza, że jest bezpiecznie.`,
  },
  generalKnowledge: {
    title: 'Wiedza ogólna, niezweryfikowana',
    message:
      'Uwagi z pamięci modelu AI, nie z ulotek leków. Zweryfikuj je przed użyciem.',
  },
  severity: {
    severe: 'Poważne',
    moderate: 'Umiarkowane',
    mild: 'Łagodne',
  },
  disclaimer: {
    title: 'Ważne informacje',
    message: merge(
      'To narzędzie ma charakter wyłącznie informacyjny i nie zastępuje porady medycznej.',
      'Zawsze skonsultuj się z kwalifikowanym specjalistą przed wprowadzeniem zmian w leczeniu.',
    ),
  },
  limitReached: {
    title: 'Osiągnięto limit',
    message: 'Możesz sprawdzić maksymalnie 5 leków jednocześnie.',
  },
  selectMoreDrugs: {
    title: 'Wybierz więcej leków',
    message: 'Proszę wybrać co najmniej 2 leki do sprawdzenia interakcji.',
  },
  error: {
    title: 'Błąd',
    message: 'Nie udało się sprawdzić interakcji leków. Spróbuj ponownie.',
  },
  recommendations: {
    severe: 'Rozważ alternatywne leki lub intensywne monitorowanie pacjenta.',
    moderate:
      'Może być konieczne dostosowanie dawki - monitoruj pacjenta uważnie.',
    mild: 'Brak natychmiastowych działań. Kontynuuj standardowe monitorowanie.',
  },
  categories: {
    cardiovascular: 'Kardiologia',
    antibiotics: 'Antybiotyki',
    painRelief: 'Leki przeciwbólowe',
    diabetes: 'Cukrzyca',
    mentalHealth: 'Zdrowie psychiczne',
    respiratory: 'Choroby układu oddechowego',
    gastrointestinal: 'Żołądkowo-jelitowe',
  },
  searchResults: {
    noResults: 'Nie znaleziono leków',
    noResultsDescription:
      'Spróbuj zmienić wyszukiwane hasło lub przeglądaj według kategorii.',
  },
} as const;

export default interactionChecker;
