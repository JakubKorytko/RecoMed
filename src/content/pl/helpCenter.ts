import values from '@src/values';
import { merge, squash } from '@src/content/helpers';

const { _ } = squash;

const helpCenter = {
  title: 'Centrum pomocy',
  searchPlaceholder: 'Szukaj pomocy...',
  getHelp: 'Uzyskaj pomoc',
  faq: 'Często zadawane pytania',
  noResults: (query: string) => `Nie znaleziono wyników dla "${query}"`,
  quickActions: {
    contactSupport: 'Skontaktuj się z pomocą techniczną',
    contactSupportSubtitle:
      'Skontaktuj się z naszym zespołem wsparcia technicznego',
    reportBug: 'Zgłoś błąd',
    reportBugSubtitle: `Pomóż nam ulepszyć ${values.appName}`,
    featureRequest: 'Zgłoś propozycję funkcji',
    featureRequestSubtitle: 'Zgłoś propozycję nowej funkcji',
    communityGuidelines: 'Zasady społeczności',
    communityGuidelinesSubtitle: `Zasady używania ${values.appName}`,
  },
  resources: {
    title: 'Materiały',
    videoTutorials: 'Tutoriale wideo',
    videoTutorialsSubtitle: `Dowiedz się, jak korzystać z ${values.appName}`,
    blog: 'Blog',
    blogSubtitle: 'Porady i dobre praktyki',
    privacyPolicy: 'Polityka prywatności',
    privacyPolicySubtitle: 'Jak chronimy Twoje dane',
    termsOfService: 'Regulamin usługi',
    termsOfServiceSubtitle: 'Zasady korzystania z usługi',
  },
  emergency: {
    title: 'Nagła potrzeba medyczna?',
    message: merge(
      `${values.appName} nie jest przeznaczony do obsługi nagłych przypadków medycznych.`,
      'Jeśli Ty lub pacjent potrzebujecie natychmiastowej pomocy, skontaktujcie się ze służbami ratunkowymi lub udajcie się do najbliższego szpitala.',
    ),
    call911: 'Zadzwoń pod numer alarmowy 112',
  },
  contactSupport: {
    title: 'Skontaktuj się z pomocą',
    message: 'Jak chcesz się skontaktować?',
    email: 'E-mail',
    cancel: 'Anuluj',
  },
  reportBug: {
    title: 'Zgłoś błąd',
    report: 'Zgłoś',
  },
  featureRequest: {
    title: 'Prośba o funkcję',
    submit: 'Zgłoś',
  },
  mailDrafts: {
    supportSubject: (name: string) => `[Wsparcie] (${name})`,
    bugSubject: (name: string) => `[Zgłoszenie błędu] (${name})`,
    featureSubject: (name: string) => `[Prośba o funkcję] (${name})`,
    supportBody: ({
      appName,
      appVersion,
      platform,
      environment,
      userName,
      userId = '?',
    }: {
      appName: string;
      appVersion: string;
      platform: string;
      environment: string;
      userName: string;
      userId: number | string | undefined;
    }) =>
      squash(
        'Witaj zespole wsparcia,',
        _,
        'Potrzebuję pomocy w sprawie:',
        _,
        'Szczegóły:',
        _,
        `Użytkownik: ${userName} (#${userId})`,
        `Aplikacja: ${appName}`,
        `Wersja: ${appVersion}`,
        `Platforma: ${platform}`,
        `Środowisko: ${environment}`,
        _,
        'Co już próbowałem/am:',
        _,
        'Oczekiwany rezultat:',
        _,
        'Dziękuję,',
        userName,
      ),
    bugBody: ({
      appName,
      appVersion,
      platform,
      environment,
      userName,
      userId = '?',
    }: {
      appName: string;
      appVersion: string;
      platform: string;
      environment: string;
      userName: string;
      userId: number | string | undefined;
    }) =>
      squash(
        'Witaj zespole wsparcia,',
        _,
        'Używając aplikacji, wystąpił następujący problem:',
        _,
        'Podsumowanie:',
        _,
        `Użytkownik: ${userName} (#${userId})`,
        `Aplikacja: ${appName}`,
        `Wersja: ${appVersion}`,
        `Platforma: ${platform}`,
        `Środowisko: ${environment}`,
        _,
        'Kroki do odtworzenia:',
        '1.',
        '2.',
        '3.',
        _,
        'Oczekiwany rezultat:',
        _,
        'Rzeczywisty rezultat:',
        _,
        'Zrzuty ekranu / nagrania / uwagi:',
        _,
        'Dziękuję,',
        userName,
      ),
    featureBody: ({
      appName,
      appVersion,
      platform,
      environment,
      userName,
      userId = '?',
    }: {
      appName: string;
      appVersion: string;
      platform: string;
      environment: string;
      userName: string;
      userId: number | string | undefined;
    }) =>
      squash(
        'Witaj zespole wsparcia,',
        _,
        'Proponuję dodać następującą funkcję:',
        _,
        `Użytkownik: ${userName} (#${userId})`,
        `Aplikacja: ${appName}`,
        `Wersja: ${appVersion}`,
        `Platforma: ${platform}`,
        `Środowisko: ${environment}`,
        _,
        'Problem / potrzeba:',
        _,
        'Proponowane rozwiązanie:',
        _,
        'Kto na tym skorzysta:',
        _,
        'Dodatkowe informacje:',
        _,
        'Dziękuję,',
        userName,
      ),
  },
  communityGuidelines: {
    title: 'Zasady społeczności',
    message: squash(
      '1. Bądź uprzejmy i profesjonalny',
      _,
      '2. Zawsze chroń prywatność pacjenta',
      _,
      '3. Dziel się informacjami opartymi na dowodach',
      _,
      '4. Zgłaszaj nieodpowiednie treści',
      _,
      '5. Nie spamuj i nie promuj własnych usług',
      _,
      '6. Weryfikuj informacje przed udostępnieniem',
      _,
      '7. Akceptuj ograniczenia narzędzi i treści',
      _,
      '8. Wspieraj innych lekarzy',
    ),
    gotIt: 'Rozumiem',
  },
} as const;

export default helpCenter;
