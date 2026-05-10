import { merge, squash } from '@src/content/helpers';
import values from '@src/values';

const { _ } = squash;

const cases = {
  medicalCases: 'Przypadki medyczne',
  sharedCases: (count: number) => `${count} udostępnionych przypadków`,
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
    draft: 'Szkic',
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
    myCases: 'Moje przypadki',
    doctorQueue: 'Kolejka lekarza',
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
  tryAdjustingSearch: 'Spróbuj dostosować swoje wyszukiwanie',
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
  commentPosted: 'Komentarz opublikowany',
  commentFailedTitle: 'Nie udało się opublikować komentarza',
  commentFailedMessage:
    'Nie można opublikować komentarza. Sprawdź połączenie i spróbuj ponownie.',
  replyPosted: (name: string) =>
    `Twoja odpowiedź dla ${name} została opublikowana.`,
  commentPostedMessage: 'Twój komentarz został opublikowany.',
  replyingTo: (name: string) => `Odpowiedź dla ${name}`,
  replyTo: (name: string) => `Odpowiedz dla ${name}...`,
  addComment: 'Dodaj komentarz...',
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
    'Nie można zatwierdzić tej rekomendacji. Sprawdź ostrzeżenia lub brakujące dane.',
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
  new: {
    title: 'Nowy przypadek',
    editTitle: 'Edytuj przypadek',
    complianceTitle: 'Zgodność i udostępnianie',
    consentToShareLabel: 'Zgoda na udostępnianie',
    consentToShareMessage:
      'Pozwól uwzględnić ten przypadek w uporządkowanej bazie wiedzy AI.',
    isDeidentifiedLabel: 'Zanonimizowany',
    isDeidentifiedMessage:
      'Potwierdź usunięcie bezpośrednich identyfikatorów pacjenta, aby nie dało się go ponownie zidentyfikować.',
    isDeidentifiedRequiredMessage:
      'Potwierdź anonimizację przypadku przed jego utworzeniem.',
    legalHoldLabel: 'Blokada prawna',
    legalHoldMessage:
      'Zapobiegaj miękkiemu usunięciu tego przypadku podczas blokady prawnej lub przeglądu retencji.',
    caseTitle: 'Tytuł przypadku',
    description: 'Opis',
    male: 'Mężczyzna',
    female: 'Kobieta',
    other: 'Inna',
    symptoms: 'Objawy',
    addSymptom: 'Dodaj objaw',
    addImage: 'Dodaj obraz',
    removeImage: 'Usuń obraz',
    enterTitle: 'Proszę wprowadzić tytuł przypadku.',
    enterDescription: 'Proszę wprowadzić opis przypadku.',
    enterAge: 'Proszę wprowadzić wiek pacjenta.',
    addSymptomRequired: 'Proszę dodać co najmniej jeden objaw.',
    caseSubmitted: 'Przypadek przesłany',
    caseSubmittedMessage: merge(
      'Twój przypadek został pomyślnie przesłany i jest teraz widoczny dla społeczności.',
    ),
    imageUploaded: 'Obraz przesłany',
    imageUploadedMessage: 'Obraz medyczny został pomyślnie przesłany.',
    imageUploadNotAvailable:
      'Przesyłanie obrazów medycznych nie jest jeszcze dostępne. Nadal możesz przesłać przypadek bez obrazów.',
    draftSavedOfflineTitle: 'Wersja robocza zapisana lokalnie',
    draftSavedOfflineMessage:
      'Wysłanie nie powiodło się. Wersja robocza została zapisana lokalnie i pozostanie dostępna.',
    urgentPriorityMessage: 'Pilne przypadki mają priorytetową widoczność',
    caseTitlePlaceholder: 'Krótki, opisowy tytuł przypadku',
    addCustomSymptom: 'Dodaj niestandardowy objaw',
    descriptionPlaceholder:
      'Podaj szczegółową historię przypadku, prezentację i istotne ustalenia kliniczne...',
    medicationsPlaceholder: 'Wymień obecne leki z dawkami (jeden na linię)',
    workingDiagnosis: 'Wstępna diagnoza',
    diagnosisPlaceholder: 'Twoja podejrzewana diagnoza (opcjonalnie)',
    treatmentPlaceholder:
      'Twoje rozważania dotyczące leczenia lub pytania do społeczności',
    tapToUploadImages: 'Dotknij, aby przesłać obrazy',
    imageUploadHint: 'RTG, MRI, skany CT, EKG lub zdjęcia',
    submitCase: 'Prześlij przypadek',
    updateCase: 'Zapisz zmiany',
    updatingCase: 'Zapisywanie zmian',
    modals: {
      uploadMedicalImage: 'Prześlij obraz medyczny',
      chooseImageSource: 'Wybierz źródło obrazu',
      selectImageType: 'Wybierz typ obrazu',
      selectImageTypeMessage: 'Jaki to typ obrazu medycznego?',
      xray: 'RTG',
      mri: 'MRI',
      ctScan: 'Skan CT',
      ultrasound: 'USG',
      ecg: 'EKG',
      photo: 'Zdjęcie',
      pathology: 'Badanie patologiczne',
    },
    symptomSuggestions: {
      fever: 'gorączka',
      headache: 'ból głowy',
      fatigue: 'zmęczenie',
      nausea: 'nudności',
      chestPain: 'ból w klatce piersiowej',
      shortnessOfBreath: 'duszność',
      cough: 'kaszel',
      dizziness: 'zawroty głowy',
      abdominalPain: 'ból brzucha',
      jointPain: 'ból stawów',
      rash: 'wysypka',
      swelling: 'obrzęk',
    },
    tagSuggestions: {
      cardiology: 'kardiologia',
      neurology: 'neurologia',
      oncology: 'onkologia',
      pediatrics: 'pediatria',
      emergency: 'medycyna ratunkowa',
      internalMedicine: 'medycyna wewnętrzna',
      radiology: 'radiologia',
      surgery: 'chirurgia',
      infectiousDisease: 'choroby zakaźne',
    },
  },
  urgent: {
    urgentCase: (count: number) => {
      let word = 'Pilnych przypadków';
      if (count === 1) {
        word = 'Pilny przypadek';
      } else if (count < 5) {
        word = 'Pilne przypadki';
      }
      return `${count} ${word} wymaga uwagi`;
    },
    tapToView: 'Dotknij, aby zobaczyć przypadki oznaczone jako pilne',
  },
  urgentOnly: 'Pilne',
} as const;

export default cases;
