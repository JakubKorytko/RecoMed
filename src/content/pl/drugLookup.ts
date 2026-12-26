import { squash } from '@src/content/helpers';
import values from '@src/values';

import type { APITypes } from '@api';

const { _ } = squash;

const drugLookup = {
  title: 'Wyszukiwarka leków',
  searching: 'Wyszukiwanie...',
  loadingMedications: 'Ładowanie leków...',
  searchPlaceholder: 'Szukaj leków...',
  recentSearches: 'Ostatnie wyszukiwania',
  clearRecentSearches: 'Wyczyść wszystko',
  noRecentSearches: 'Brak ostatnich wyszukiwań.',
  recentSearchesLoadFailed: 'Nie udało się wczytać ostatnich wyszukiwań.',
  retryLoadRecentSearches: 'Spróbuj ponownie',
  browseByCategory: 'Przeglądaj według kategorii',
  allMedications: 'Wszystkie leki',
  interactionChecker: {
    title: 'Sprawdź interakcje leków',
    subtitle: 'Sprawdź interakcje między wieloma lekami',
    button: 'Sprawdź interakcje',
  },
  drugDetail: {
    indications: 'Wskazania',
    contraindications: 'Przeciwwskazania',
    commonSideEffects: 'Działania niepożądane',
    drugInteractions: 'Interakcje leków',
    labelSummaryTitle: 'Podsumowanie ulotki',
    warnings: 'Ostrzeżenia',
    openDailyMed: 'Otwórz DailyMed',
    noLabelInformation:
      'Szczegółowe informacje z ulotki nie są jeszcze dostępne dla tego leku. Otwórz DailyMed, aby zobaczyć ulotkę.',
  },
  categoryResults: {
    empty: 'Nie znaleziono leków w tej kategorii',
  },
  searchResults: {
    noResults: 'Nie znaleziono leków',
    noResultsDescription:
      'Spróbuj zmienić wyszukiwane hasło lub przeglądaj po kategorii.',
  },
  categories: {
    cardiovascular: 'Kardiologia',
    antibiotics: 'Antybiotyki',
    painRelief: 'Leki przeciwbólowe',
    diabetes: 'Cukrzyca',
    mentalHealth: 'Zdrowie psychiczne',
    gastrointestinal: 'Żołądkowo-jelitowe',
  },
  share: {
    successTitle: 'Informacja o leku udostępniona',
    successMessage: 'Informacja o leku została skopiowana do schowka.',
    ok: 'OK',
    message: (drug: APITypes.Drugs.DrugInfo) =>
      squash(
        `${drug.name} (${drug.genericName})`,
        _,
        `Producent: ${drug.manufacturer}`,
        `Postać leku: ${drug.dosageForm}`,
        _,
        'Wskazania:',
        ...drug.indications.map((i) => `- ${i}`),
        _,
        `Dowiedz się więcej w aplikacji ${values.appName}.`,
      ),
  },
  prescribingInfo: {
    downloadSuccessTitle: 'PDF pobrany',
    downloadSuccessMessage:
      'Pełna informacja o przepisywaniu PDF została zapisana na Twoim urządzeniu.',
    close: 'Zamknij',
    downloadPDF: 'Pobierz PDF',
    fullPrescribingInformation: 'Pełne informacje o przepisywaniu',
    message: (drug: APITypes.Drugs.DrugInfo) => {
      const interactionsList =
        drug.interactions.length > 0
          ? drug.interactions
              .map((i) => `- ${i.drugName} (${i.severity}): ${i.description}`)
              .join('\n')
          : '- Zobacz sekcję interakcji leków';
      return squash(
        `NAZWA OGÓLNA: ${drug.genericName}`,
        _,
        `POSTAĆ LEKU: ${drug.dosageForm}`,
        _,
        `PRODUCENT: ${drug.manufacturer}`,
        _,
        'WSKAZANIA I ZASTOSOWANIE:',
        ...drug.indications.map((i) => `- ${i}`),
        _,
        'PRZECIWWSKAZANIA:',
        ...drug.contraindications.map((c) => `- ${c}`),
        _,
        'OSTRZEŻENIA I ŚRODKI OSTROŻNOŚCI:',
        '- Monitoruj pacjenta uważnie podczas początkowego leczenia',
        '- Dostosuj dawkę w zależności od reakcji pacjenta',
        '- Przerwij, jeśli wystąpią działania niepożądane',
        _,
        'DZIAŁANIA NIEPOŻĄDANE:',
        ...drug.sideEffects.map((s) => `- ${s}`),
        _,
        'INTERAKCJE LEKÓW:',
        interactionsList,
      );
    },
  },
} as const;

export default drugLookup;
