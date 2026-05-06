import values from '@src/values';
import { merge } from '@src/content/helpers';

const about = {
  title: `O ${values.appName}`,
  hero: {
    subtitle: 'Platforma współpracy klinicznej',
    version: `Wersja ${values.version}`,
  },
  mission: {
    title: 'Nasza misja',
    text: merge(
      'Wspieramy pracowników ochrony zdrowia dzięki analizom opartym na AI oraz narzędziom do współpracy,',
      'umożliwiając podejmowanie trafniejszych decyzji klinicznych i poprawę wyników leczenia pacjentów na całym świecie.',
    ),
  },
  features: {
    title: 'Co oferujemy',
    physicianCommunity: {
      title: 'Społeczność lekarzy',
      description:
        'Połącz się ze zweryfikowanymi pracownikami ochrony zdrowia na całym świecie',
    },
    caseSharing: {
      title: 'Udostępnianie przypadków',
      description:
        'Udostępniaj i dyskutuj nad złożonymi przypadkami medycznymi w sposób bezpieczny',
    },
    expertDiscussions: {
      title: 'Dyskusje ekspertów',
      description: 'Zaangażuj się w dyskusje oparte na dowodach medycznych',
    },
    drugInformation: {
      title: 'Informacje o lekach',
      description:
        'Uzyskaj dostęp do kompleksowych danych o lekach i interakcjach',
    },
    aiPoweredInsights: {
      title: 'Analizy oparte na AI',
      description:
        'Korzystaj z inteligentnych rekomendacji generowanych przez zaawansowaną sztuczną inteligencję',
    },
    hipaaCompliant: {
      // TODO: Verify
      title: 'Zgodność z HIPAA',
      // TODO: Verify
      description:
        'Bezpieczeństwo klasy enterprise w zakresie ochrony danych pacjentów',
    },
  },
  stats: {
    physicians: 'Lekarzy',
    casesShared: 'Udostępnionych przypadków',
    countries: 'Krajów',
  },
  team: {
    title: 'Zespół kierowniczy',
  },
  social: {
    title: 'Połącz się z nami',
    twitter: 'Twitter',
    linkedin: 'LinkedIn',
    website: 'Strona internetowa',
  },
  legal: {
    termsOfService: 'Regulamin serwisu',
    privacyPolicy: 'Polityka prywatności',
    openSourceLicenses: 'Licencje open source',
  },
  footer: {
    madeWith: 'Stworzone z ❤️ dla pracowników ochrony zdrowia',
    copyright: `© ${values.copyrightYear} ${values.appName} Wszelkie prawa zastrzeżone.`, // Standardowa formuła prawna
  },
} as const;

export default about;
