import { merge, squash } from '@src/content/helpers';
import values from '@src/values';

const { _ } = squash;

const lastUpdated = '1 stycznia 2026' as const;

const termsOfService = {
  title: 'Regulamin usługi',
  lastUpdated: `Wprowadzono: ${lastUpdated}`,
  sectionTitles: {
    eligibility: 'Odpowiedzialność',
    accountResponsibilities: 'Odpowiedzialność konta',
    professionalConduct: 'Zachowanie profesjonalne',
    patientPrivacyAndHIPAA: 'Prywatność pacjenta & HIPAA',
    contentGuidelines: 'Wytyczne dotyczące treści',
    intellectualProperty: 'Własność intelektualna',
    limitationOfLiability: 'Odpowiedzialność ograniczona',
    termination: 'Zawieszenie konta',
    changesToTerms: 'Zmiany w regulaminie',
  },
  welcome: `Witaj w ${values.appName}`,
  introduction: merge(
    `Korzystając z ${values.appName}, zgadzasz się na nasz Regulamin usługi.`,
    'Przeczytaj go dokładnie przed korzystaniem z naszej platformy.',
  ),
  warningTitle: 'Ważne informacje',
  warningText: merge(
    `${values.appName} jest narzędziem do współpracy dla profesjonalistów służby zdrowia.`,
    'Nie jest ono zamiennikiem decyzji medycznych.',
    'Wszystkie decyzje medyczne pozostają w gestii lekarza prowadzącego pacjenta.',
  ),
  toUseRecoMed: squash(
    `Aby korzystać z ${values.appName}, musisz:`,
    _,
    '• Być licencjonowanym pracownikiem służby zdrowia.',
    '• Podać dokładne informacje dotyczące swoich kwalifikacji.',
    '• Przejść proces weryfikacji.',
    '• Mieć co najmniej 21 lat.',
    '• Posiadać uprawnienia do wykonywania zawodu lekarza.',
    _,
    'Zastrzegamy sobie prawo do weryfikacji Twoich kwalifikacji i możemy zawiesić konta, które podają fałszywe informacje.',
  ),
  accountResponsibilities: squash(
    'Jesteś odpowiedzialny za:',
    _,
    '• Zachowanie poufności swojego konta.',
    '• Wszystkie działania, które zachodzą pod Twoim kontem.',
    '• Powiadomienie nas o nieautoryzowanym dostępie.',
    '• Zachowanie aktualności swoich informacji profesjonalnych.',
    '• Używanie silnego, unikalnego hasła.',
  ),
  professionalConduct: squash(
    `Podczas korzystania z ${values.appName}, zgadzasz się:`,
    _,
    '• Zachowywać profesjonalne i szlachetne komunikację.',
    '• Dostarczać dokładne i oparte na dowodach informacje.',
    '• Respektować poufność danych pacjenta w każdej chwili.',
    '• Nigdy nie dzielić się identyfikowalnymi informacjami pacjenta.',
  ),
  patientPrivacyAndHIPAA: squash(
    'Musisz zapewnić zgodę na ochronę danych pacjenta:',
    _,
    '• Nigdy nie dzielić się danymi pacjenta bez uprawnień.',
    '• De-identyfikować wszystkie dane pacjenta w przypadkach.',
    '• Używać przypadków do celów edukacyjnych tylko.',
    '• Uzyskać właściwe pozwolenie przy potrzebie.',
    '• Zgłosić wszelkie podejrzenia o naruszeniu prywatności.',
  ),
  contentGuidelines: squash(
    'Treści, które udostępniasz, muszą:',
    _,
    '• Być dokładnymi i opartymi na dowodach.',
    '• Nie naruszać praw własności intelektualnej.',
    '• Nie zawierać spamu ani materiałów promocyjnych.',
    '• Nie zawierać złośliwych lub szkodliwych treści.',
    '• Spełniać standardy profesjonalne medyczne.',
  ),
  intellectualProperty: squash(
    `${values.appName} jest właścicielem wszystkich treści i technologii platformy`,
    _,
    '• Zachowujesz prawa do treści, które tworzysz.',
    '• Przekazujesz nam licencję do wyświetlania Twoich treści.',
    '• Nie możesz kopiować ani powielać funkcji platformy.',
    '• Zastrzeżone są znaki towarowe i loga.',
  ),
  limitationOfLiability: squash(
    `${values.appName} jest dostarczany "tak jak jest" bez gwarancji:`,
    _,
    '• Nie gwarantujemy dokładności treści użytkownika.',
    '• Nie jesteśmy odpowiedzialni za decyzje medyczne.',
    '• Nie jesteśmy odpowiedzialni za treści innych użytkowników.',
    '• Odpowiedzialność ograniczona do największego zakresu, jakie wynika z prawa.',
    '• Nie udzielamy porad medycznych ani diagnoz.',
  ),
  termination: squash(
    'Możemy zawiesić lub zawiesić Twoje konto za:',
    _,
    '• Naruszenie naszych Regulaminów.',
    '• Niestosowanie się do profesjonalizmu.',
    '• Fałszywe informacje o kwalifikacjach.',
    '• Naruszenie prywatności lub bezpieczeństwa.',
    '• Długie okresy bezaktywności.',
  ),
  changesToTerms: squash(
    'Możemy aktualizować nasze Regulamin w dowolnym momencie:',
    _,
    '• Powiadomimy Cię o istotnych zmianach.',
    '• Kontynuowanie korzystania z naszej usługi oznacza zgodę.',
    '• Możesz porzucić nasz Regulamin, jeśli nie zgadzasz się na zmiany.',
    '• Poprzednie wersje dostępne są na żądanie.',
  ),
  agreement: merge(
    `Korzystając z ${values.appName}, zgadzasz się, że przeczytałeś, zrozumiałeś i akceptujesz nasz Regulamin usługi.`,
  ),
  questions: 'Pytania dotyczące naszego Regulaminu?',
} as const;

export default termsOfService;
