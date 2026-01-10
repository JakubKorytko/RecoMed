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
    contactSupport: 'Skontaktuj się z pomocą',
    contactSupportSubtitle:
      'Skontaktuj się z naszym zespołem pomocy technicznej',
    reportBug: 'Zgłoś błąd',
    reportBugSubtitle: `Pomóż nam ulepszyć ${values.appName}`,
    featureRequest: 'Prośba o funkcję',
    featureRequestSubtitle: 'Prośba o nową funkcję',
    communityGuidelines: 'Zasady społeczności',
    communityGuidelinesSubtitle: `Zasady używania ${values.appName}`,
  },
  resources: {
    videoTutorials: 'Tutoriale wideo',
    videoTutorialsSubtitle: `Dowiedz się, jak używać ${values.appName}`,
    blog: 'Blog',
    blogSubtitle: 'Porady i najlepsze praktyki',
    privacyPolicy: 'Polityka prywatności',
    privacyPolicySubtitle: 'Jak chronimy Twoje dane',
    termsOfService: 'Regulamin usługi',
    termsOfServiceSubtitle: 'Wytyczne użytkowania',
  },
  emergency: {
    title: 'Nagła potrzeba medyczna?',
    message: merge(
      `${values.appName} nie jest przeznaczony do nagłych potrzeb medycznych.`,
      'Jeśli jesteś lub pacjent potrzebuje natychmiastowej pomocy medycznej,',
      'skontaktuj się z usługami ratunkowymi lub przejdź do najbliższego szpitala.',
    ),
    call911: 'Zadzwoń 911',
  },
  contactSupport: {
    title: 'Skontaktuj się z pomocą',
    message: 'Jak chcesz się skontaktować?',
    email: 'Email',
    liveChat: 'Live Chat',
    liveChatMessage: 'Łączenie z agentem pomocy technicznej...',
    cancel: 'Anuluj',
  },
  reportBug: {
    title: 'Zgłoś błąd',
    message: 'Opisz problem, który napotkałeś:',
    report: 'Zgłoś',
    thankYou: 'Dziękujemy',
    thankYouMessage:
      'Twoje zgłoszenie błędu zostało przesłane. Nasz zespół przeanalizuje je w ciągu 24 godzin.',
  },
  featureRequest: {
    title: 'Prośba o funkcję',
    message: 'Miło Cię słuchać! Zgłoś swoją prośbę o nową funkcję:',
    submit: 'Zgłoś',
    thankYou: 'Dziękujemy',
    thankYouMessage:
      'Twoja prośba o nową funkcję została przesłana. Nasz zespół przeanalizuje ją w ciągu 24 godzin.',
  },
  communityGuidelines: {
    title: 'Zasady społeczności',
    message: squash(
      '1. Bądź miły i profesjonalny',
      _,
      '2. Zawsze chronić prywatność pacjenta',
      _,
      '3. Dzielić się informacjami opartymi na dowodach',
      _,
      '4. Zgłaszać nieodpowiednie treści',
      _,
      '5. Nie spamować i nie promować samodzielnie',
      _,
      '6. Weryfikować przed udostępnianiem',
      _,
      '7. Akceptować ograniczenia',
      _,
      '8. Wspierać innych lekarzy',
    ),
    gotIt: 'Rozumiem',
  },
} as const;

export default helpCenter;
