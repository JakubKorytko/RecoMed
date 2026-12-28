import { squash } from '@src/content/helpers';
import values from '@src/values';
import { plural } from '@src/content/pl/helpers';
import newCases from './new';

const { _ } = squash;

const cases = {
  medicalCases: 'Przypadki medyczne',
  sharedCases: (count: number) =>
    `${count} ${plural(count, { one: 'udostępniony przypadek', few: 'udostępnione przypadki', many: 'udostępnionych przypadków' })}`,
  searchPlaceholder: 'Szukaj przypadków, objawów, tagów...',
  mostLiked: 'Najbardziej lubiane',
  mostDiscussed: 'Najczęściej dyskutowane',
  withImages: 'Z obrazami',
  removedFromSaved: 'Usunięty z zapisanych',
  caseSaved: 'Zapisany przypadek',
  caseRemovedFromSaved:
    'Ten przypadek został usunięty z Twoich zapisanych przypadków.',
  caseSavedMessage:
    'Ten przypadek został zapisany. Możesz uzyskać do niego dostęp z Twojego profilu.',
  checkOutThisMedicalCase: ({
    title,
    diagnosis,
  }: {
    title: string;
    diagnosis?: string;
  }) =>
    squash(
      `Sprawdź ten przypadek medyczny w aplikacji ${values.appName}: "${title}"`,
      _,
      `Diagnoza: ${diagnosis ?? 'Oczekuje'}`,
      _,
      `Otwórz w aplikacji ${values.appName}, aby zobaczyć szczegóły i wziąć udział.`,
    ),
  shareCase: 'Udostępnij przypadek',
  shareCaseMessage:
    'Link do przypadku skopiowany do schowka! Udostępnij go swoim współpracownikom.',
  caseDetails: 'Szczegóły przypadku',
  proposedTreatment: 'Proponowana terapia',
  medicalImages: (count: number) => `Obrazy medyczne (${count})`,
  category: {
    drugInteraction: 'Interakcja leków',
    diagnosis: 'Diagnoza',
    treatment: 'Terapia',
    sideEffects: 'Działania niepożądane',
    general: 'Ogólne',
  },
  status: {
    in_review: 'W ocenie',
    awaiting_clarification: 'Oczekuje doprecyzowania',
    escalated: 'Eskalowany',
    approved: 'Zatwierdzony',
    updated: 'Zaktualizowany',
    closed: 'Zamknięty',
    reopened: 'Ponownie otwarty',
  },
  additionalFilters: {
    all: 'Wszystkie przypadki',
    mine: 'Moje przypadki',
    toReview: 'Do recenzji',
  },
  imageTypeLabels: {
    xray: 'RTG',
    mri: 'MRI',
    ct: 'Skan CT',
    ultrasound: 'USG',
    photo: 'Zdjęcie',
    ecg: 'EKG',
    pathology: 'Badanie patologiczne',
  },
  patientInformation: 'Informacje o pacjencie',
  age: 'Wiek',
  gender: 'Płeć',
  years: 'lat',
  presentingSymptoms: 'Objawy występujące przy chorobie',
  caseDescription: 'Opis przypadku',
  currentMedications: 'Aktualne leki',
  posted: 'Opublikowany',
  urgentLabel: 'PILNE',
  noCasesFound: 'Nie znaleziono przypadków',
  noMatchesFor: (query: string) => `Nic nie pasuje do "${query}"`,
  tryAdjustingSearch: 'Spróbuj dostosować swoje wyszukiwanie',
  clearSearch: 'Wyczyść wyszukiwanie',
  noCasesInStatus: (status: string) =>
    `Brak przypadków ze statusem "${status}"`,
  noCasesInStatusHint: 'Żaden przypadek nie ma teraz tego statusu',
  showAllCases: 'Pokaż wszystkie przypadki',
  shareCaseToGetInsights:
    'Udostępnij przypadek, aby uzyskać opinie od społeczności',
  shareNewCase: 'Udostępnij nowy przypadek',
  caseNotFound: 'Przypadek nie znaleziony',
  caseNotFoundMessage: 'Przypadek nie znaleziony',
  edited: 'edytowano',
  edit: 'Edytuj',
  delete: 'Usuń',
  history: 'Historia',
  viewHistory: 'Pokaż historię',
  editContent: 'Edytuj treść',
  deleteContent: 'Usuń treść',
  deleteCaseTitle: 'Usuń przypadek',
  deleteCaseConfirm:
    'Czy na pewno chcesz usunąć ten przypadek? Tej czynności nie można cofnąć.',
  deleteSuccessTitle: 'Usunięto przypadek',
  deleteSuccessMessage: 'Przypadek został usunięty.',
  deleteFailedTitle: 'Usuwanie nie powiodło się',
  deleteFailedMessage: 'Nie można usunąć przypadku. Spróbuj ponownie.',
  confirmDelete:
    'Czy na pewno chcesz usunąć ten komentarz? Tej czynności nie można cofnąć.',
  errorUpdating: 'Nie można zaktualizować komentarza. Spróbuj ponownie.',
  errorDeleting: 'Nie można usunąć komentarza. Spróbuj ponownie.',
  comments: (count: number) => `Komentarze (${count})`,
  noCommentsYet:
    'Nie ma jeszcze komentarzy. Bądź pierwszą osobą, która podzieli się swoimi przemyśleniami.',
  caseShort: 'Przypadek',
  commentPosted: 'Komentarz opublikowany',
  commentFailedTitle: 'Nie udało się opublikować komentarza',
  commentFailedMessage:
    'Nie można opublikować komentarza. Sprawdź połączenie i spróbuj ponownie.',
  replyPosted: (name: string) =>
    `Twoja odpowiedź dla ${name} została opublikowana.`,
  commentPostedMessage: 'Twój komentarz został opublikowany.',
  replyingTo: (name: string) => `Odpowiedź dla ${name}`,
  replyTo: (name: string) => `Odpowiedz dla ${name}...`,
  addComment: 'Dołącz do dyskusji...',
  markAccepted: 'Oznacz jako przyjętą odpowiedź',
  unmarkAccepted: 'Usuń oznaczenie przyjętej odpowiedzi',
  acceptFailed: 'Nie udało się zmienić przyjętej odpowiedzi. Spróbuj ponownie.',
  sortOldest: 'Najstarsze',
  sortTop: 'Najlepsze',
  caseAuthorBadge: 'Autor',
  moreActions: 'Więcej',
  hideReplies: 'Ukryj odpowiedzi',
  showRepliesWithCount: (count: number) => `Pokaż odpowiedzi (${count})`,
  workflowHistory: 'Historia workflow',
  workflowNoEvents: 'Brak zarejestrowanych zdarzeń workflow.',
  availableTransitions: 'Dostępne zmiany statusu',
  workflowUpdateFailed: 'Nie udało się zaktualizować workflow',
  workflowUpdateFailedMessage:
    'Nie można wykonać wybranej zmiany statusu. Spróbuj ponownie.',
  workflowActions: {
    created: 'Utworzono przypadek',
    assigned: 'Przypisano przypadek',
    state_changed: 'Zmieniono status',
    escalated: 'Eskalowano przypadek',
    clarification_requested: 'Poproszono o doprecyzowanie',
    approved: 'Zatwierdzono przypadek',
    closed: 'Zamknięto przypadek',
    reopened: 'Ponownie otwarto przypadek',
  },
  finalRecommendations: 'Rekomendacje końcowe',
  aiDraftRecommendations: 'Wersje robocze AI',
  doctorDraftRecommendations: 'Wersje robocze lekarza',
  groundedEvidenceTitle: 'Oparte na dawnych przypadkach i dyskusjach',
  groundedEvidenceSubtitle:
    'Pobrany kontekst użyty do wygenerowania tej wersji roboczej. Traktuj go jako wsparcie, nie ostateczną odpowiedź.',
  citationsTitle: 'Cytowania',
  provenanceTitle: 'Pochodzenie',
  modelMetaTitle: 'Metadane modelu',
  sourceTypes: {
    case: 'Przypadek',
    discussion: 'Dyskusja',
  },
  approveRecommendation: 'Zatwierdź rekomendację',
  recommendationApprovalFailed: 'Nie udało się zatwierdzić rekomendacji',
  recommendationApprovalFailedMessage:
    'Nie można zatwierdzić tej rekomendacji. Sprawdź ostrzeżenia albo odśwież przypadek, jeśli był edytowany.',
  confidenceLabel: ({ confidence }: { confidence: number }) =>
    `Pewność: ${confidence}%`,
  approvedBy: ({ name }: { name: string }) => `Zatwierdził: ${name}`,
  draftBy: ({ name }: { name: string }) => `Wersja robocza: ${name}`,
  warningStates: {
    none: 'Brak ostrzeżeń',
    missing_context: 'Ostrzeżenie: brak kontekstu',
    high_risk_drug: 'Ostrzeżenie: lek wysokiego ryzyka',
    contraindicated: 'Ostrzeżenie: przeciwwskazane',
  },
  complianceTitle: 'Zgodność i udostępnianie',
  consentToShare: ({ value }: { value: string }) =>
    `Zgoda na udostępnianie: ${value}`,
  deidentified: ({ value }: { value: string }) =>
    `Dane zanonimizowane: ${value}`,
  legalHold: ({ value }: { value: string }) => `Blokada prawna: ${value}`,
  yes: 'Tak',
  no: 'Nie',
  exportCaseReport: 'Eksportuj raport zgodności przypadku',
  exportSuccessTitle: 'Wyeksportowano przypadek',
  exportSuccessMessage: ({ auditCount }: { auditCount: number }) =>
    `Eksport zakończony. Liczba zdarzeń audytowych: ${auditCount}.`,
  exportFailedTitle: 'Nieudany eksport',
  exportFailedMessage:
    'Nie można wyeksportować raportu przypadku. Sprawdź uprawnienia i spróbuj ponownie.',
  accepted: 'Zaakceptowane',
  reply: 'Odpowiedz',
  new: newCases,
  urgent: {
    urgentCase: (count: number) =>
      `${count} ${plural(count, { one: 'pilny przypadek wymaga', few: 'pilne przypadki wymagają', many: 'pilnych przypadków wymaga' })} uwagi`,
    tapToView: 'Dotknij, aby zobaczyć przypadki oznaczone jako pilne',
  },
  urgentOnly: 'Pilne',
  participants: {
    title: 'Uczestnicy',
    author: 'Autor',
    reviewer: 'Recenzent',
    secondOpinion: 'Druga opinia',
    contributors: 'Współpracownicy',
    nobody: 'Jeszcze nikt',
    choose: 'Wybierz',
    search: 'Szukaj po imieniu, nazwisku, specjalizacji lub szpitalu',
    save: 'Zapisz',
    pickSecondOpinion: 'Kto ma wydać drugą opinię?',
    owner: 'Właściciel',
    noMatch: 'Nikt nie pasuje do wyszukiwania',
  },
  audit: {
    open: 'Dziennik audytu',
    system: 'System',
    empty: 'Brak wpisów',
    // Keys are the event_type values the API returns, so a label is looked up by them directly
    events: {
      'case.approve': 'Przypadek zatwierdzony',
      'case.assign': 'Zmiana uczestników',
      'case.delete': 'Przypadek usunięty',
      'case.edit': 'Przypadek edytowany',
      'case.export': 'Przypadek wyeksportowany',
      'case.reopen': 'Przypadek otwarty ponownie',
      'case.state_change': 'Zmiana statusu',
      'case.view': 'Przypadek wyświetlony',
      'recommendation.approve': 'Rekomendacja zatwierdzona',
      'recommendation.override': 'Rekomendacja nadpisana',
      'case.create': 'Utworzono przypadek',
      'case.like': 'Polubiono przypadek',
      'case.unlike': 'Cofnięto polubienie',
      'comment.add': 'Dodano komentarz',
      'comment.edit': 'Edytowano komentarz',
      'comment.delete': 'Usunięto komentarz',
      'comment.hide': 'Moderacja ukryła komentarz',
      'comment.like': 'Polubiono komentarz',
      'comment.unlike': 'Cofnięto polubienie komentarza',
      'comment.accept': 'Zaakceptowano odpowiedź',
      'comment.unaccept': 'Cofnięto akceptację odpowiedzi',
      'recommendation.draft': 'Utworzono szkic zalecenia',
      'recommendation.delete': 'Usunięto zalecenie',
    },
  },
} as const;

export default cases;
