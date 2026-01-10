import values from '@src/values';
import { merge } from '@src/content/helpers';

const about = {
  title: `O ${values.appName}`,
  hero: {
    subtitle: 'Platforma współpracy lekarzy',
    version: `Wersja ${values.version}`,
  },
  mission: {
    title: 'Nasza misja',
    text: merge(
      'Zapewniamy profesjonalistom służby zdrowia AI-driven insights i narzędzia współpracy,',
      'umożliwiające lepsze decyzje medyczne i poprawę wyników pacjentów na całym świecie.',
    ),
  },
  features: {
    title: 'Co oferujemy',
    physicianCommunity: {
      title: 'Społeczność lekarzy',
      description:
        'Połącz się z profesjonalistami służby zdrowia na całym świecie',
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
      title: 'AI-driven insights',
      description:
        'Uzyskaj inteligentne rekomendacje za pomocą zaawansowanej sztucznej inteligencji',
    },
    hipaaCompliant: {
      title: 'Zgodność HIPAA',
      description:
        'Zabezpieczenie na poziomie przedsiębiorstwa dla ochrony danych pacjenta',
    },
  },
  stats: {
    physicians: 'Lekarze',
    casesShared: 'Przypadki udostępnione',
    countries: 'Kraje',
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
    termsOfService: 'Regulamin usługi',
    privacyPolicy: 'Polityka prywatności',
    openSourceLicenses: 'Otwarte źródła',
  },
  footer: {
    madeWith: 'Stworzone z ❤️ dla profesjonalistów służby zdrowia',
    copyright: `© ${values.copyrightYear} ${values.appName} Inc. Wszystkie prawa zastrzeżone.`,
  },
} as const;

export default about;
