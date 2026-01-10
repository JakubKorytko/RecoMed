import { merge, squash } from '@src/content/helpers';
import values from '@src/values';

const { _ } = squash;

const cases = {
  medicalCases: 'Przypadki medyczne',
  sharedCases: (count: number) => `${count} przypadków udostępnionych`,
  searchPlaceholder: 'Szukaj przypadków, objawów, tagów...',
  mostLiked: 'Najbardziej lubiany',
  mostDiscussed: 'Najbardziej dyskutowany',
  withImages: 'Z obrazami',
  loadingCases: 'Ładowanie przypadków...',
  loadingCase: 'Ładowanie przypadku...',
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
    'Link do przypadku skopiowany do schowka! Udostępnij go swoim kolegom.',
  caseDetails: 'Szczegóły przypadku',
  proposedTreatment: 'Proponowana terapia',
  medicalImages: (count: number) => `Obrazy medyczne (${count})`,
  category: {
    drug_interaction: 'Interakcja leków',
    diagnosis: 'Diagnoza',
    treatment: 'Terapia',
    side_effects: 'Działania niepożądane',
    general: 'Ogólne',
  },
  status: {
    open: 'Otwarty',
    inReview: 'W ocenie',
    resolved: 'Rozwiązany',
    archived: 'Zarchiwizowany',
  },
  additionalFilters: {
    all: 'Wszystkie przypadki',
    myCases: 'Moje przypadki',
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
  comments: (count: number) => `Komentarze (${count})`,
  commentPosted: 'Komentarz opublikowany',
  replyPosted: (name: string) =>
    `Twoja odpowiedź do ${name} została opublikowana.`,
  commentPostedMessage: 'Twój komentarz został opublikowany.',
  replyingTo: (name: string) => `Odpowiadanie do ${name}`,
  replyTo: (name: string) => `Odpowiedz do ${name}...`,
  addComment: 'Dodaj komentarz...',
  accepted: 'Zaakceptowane',
  reply: 'Odpowiedz',
  new: {
    title: 'Nowy przypadek',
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
} as const;

export default cases;
