import { merge } from '@src/content/helpers';

const interactionChecker = {
  title: 'Sprawdź interakcje leków',
  searching: 'Szukanie...',
  howToUse: {
    title: 'Jak to działa',
    message: merge(
      'Dodaj do 5 leków do sprawdzenia potencjalnych interakcji leków.',
      'To jest szybkie sprawdzenie AI, więc każdą wątpliwość zweryfikuj ręcznie przed działaniem.',
    ),
  },
  addMedications: 'Dodaj leki',
  searchPlaceholder: 'Szukaj leków...',
  category: 'Kategoria',
  orBrowseByCategory: 'Lub przeglądaj po kategorii',
  allMedications: 'Wszystkie leki',
  selectedMedications: (count: number, max: number) =>
    `Wybrane leki (${count}/${max})`,
  checkInteractions: 'Szybkie AI sprawdzenie',
  checking: 'Sprawdzanie...',
  quickCheck: {
    title: 'Tylko szybka weryfikacja',
  },
  results: 'Wyniki',
  noInteractionsFound: {
    title: 'Nie znaleziono interakcji',
    message:
      'Nie znaleziono istotnych interakcji leków między wybranymi lekami.',
  },
  severity: {
    severe: 'Silna',
    moderate: 'Średnia',
    mild: 'Łagodna',
  },
  disclaimer: {
    title: 'Ważne informacje',
    message: merge(
      'Ta funkcja jest tylko informacyjna i nie powinna zastępować porady lekarskiej.',
      'Zawsze skonsultuj się z kwalifikowanym lekarzem przed wprowadzeniem zmian w leczeniu.',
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
    severe: 'Zalecane alternatywne leki lub konieczne jest śledzenie pacjenta.',
    moderate:
      'Może być konieczne dostosowanie dawki. Należy śledzić pacjenta ostrożnie.',
    mild: 'Brak natychmiastowych działań. Kontynuuj standardowe monitorowanie.',
  },
  categories: {
    cardiovascular: 'Kardiologiczne',
    antibiotics: 'Antybiotyki',
    painRelief: 'Przeciwbólowe',
    diabetes: 'Cukrzyca',
    mentalHealth: 'Zdrowie psychiczne',
    respiratory: 'Oddechowe',
  },
  searchResults: {
    noResults: 'Nie znaleziono leków',
    noResultsDescription:
      'Spróbuj zmienić wyszukiwane hasło lub przeglądaj po kategorii.',
  },
} as const;

export default interactionChecker;
