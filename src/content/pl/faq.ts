import { merge } from '@src/content/helpers';
import values from '@src/values';
import {
  shouldShowBoldStatements,
  shouldShowPrivacySecurityPage,
  shouldShowVerificationSection,
} from '@src/utils/featureFlags';

const { guard, ifElse } = merge;

const faq = {
  title: 'Często zadawane pytania',
  questions: {
    howToShareMedicalCase: {
      question: 'Jak mogę udostępnić przypadek medyczny?',
      answer: merge(
        'Kliknij przycisk "+" w zakładce "Przypadki" lub użyj szybkiego działania "Nowy przypadek" na ekranie głównym.',
        'Wypełnij informacje o pacjencie (dane zanonimizowane), objawy oraz ewentualne istotne obrazy medyczne.',
        'Twój przypadek będzie widoczny dla innych zweryfikowanych lekarzy.',
      ),
    },
    howIsMyDataProtected: {
      question: 'Jak moje dane są chronione?',
      answer: merge(
        guard(
          merge(
            `${values.appName} stosuje szyfrowanie end-to-end dla komunikacji,`,
            'szyfrowanie AES-256 dla danych przechowywanych oraz utrzymuje infrastrukturę zgodną z HIPAA.',
          ),
          shouldShowBoldStatements('hipaa'),
        ),
        'Nie sprzedajemy Twoich danych i regularnie przeprowadzamy audyty bezpieczeństwa.',
      ),
    },
    howToGetVerifiedAsAPhysician: {
      question: 'Jak mogę zostać zweryfikowanym lekarzem?',
      answer: ifElse(
        merge(
          'Podczas rejestracji podaj numer swojej licencji medycznej, NPI oraz dane instytucji.',
          'Nasz zespół zwykle weryfikuje poświadczenia w ciągu 24–48 godzin; otrzymasz e-mail po zakończeniu weryfikacji.',
        ),
        merge(
          'W tej chwili proces weryfikacji nie jest jeszcze w pełni wdrożony.',
          'Chociaż istnieją przypadki, w których niektóre osoby są weryfikowane w wyniku bezpośredniego kontaktu, planuje się udostępnienie tej funkcji szerszemu gronu użytkowników.',
        ),
        shouldShowVerificationSection(),
      ),
    },
    canIUseRecoMedForOfficialMedicalAdvice: {
      question: `Czy mogę używać ${values.appName} do oficjalnych porad medycznych?`,
      answer: merge(
        `${values.appName} jest przeznaczony do współpracy i edukacji, a nie do udzielania oficjalnych porad medycznych.`,
        'Wszystkie decyzje kliniczne pozostają w gestii lekarza prowadzącego. Zawsze stosuj profesjonalny osąd.',
      ),
    },
    howToMessageAnotherPhysician: {
      question: 'Jak mogę wysłać wiadomość innemu lekarzowi?',
      answer: merge(
        'Wejdź na profil lekarza, klikając jego nazwisko lub avatar w aplikacji, a następnie wybierz "Wiadomość".',
        'Możesz też znaleźć lekarzy na karcie "Społeczność" lub rozpocząć rozmowę z poziomu karty "Wiadomości".',
      ),
    },
    whatShouldIDoIfISeeInappropriateContent: {
      question: 'Co powinienem zrobić, jeśli widzę nieodpowiednie treści?',
      answer: merge(
        'Na dowolnym przypadku, dyskusji lub wiadomości kliknij ikonkę flagi.',
        'Opisz problem - nasz zespół moderacji rozpatrzy zgłoszenie tak szybko, jak to możliwe.',
      ),
    },
    howToDeleteMyAccount: {
      question: 'Jak mogę usunąć moje konto?',
      answer: merge(
        ifElse(
          'Przejdź do Profil > Prywatność i Bezpieczeństwo > Usuń Konto.',
          'Przejdź do Profil > Usuń Konto i wypełnij formularz.',
          shouldShowPrivacySecurityPage(),
        ),
        'Zauważ, że ta akcja jest stała i usunie wszystkie Twoje przypadki, dyskusje i wiadomości.',
      ),
    },
    canIUseRecoMedOffline: {
      question: `Czy mogę używać ${values.appName} offline?`,
      answer: merge(
        `${values.appName} wymaga połączenia z internetem do działania.`,
        'Jednak uprzednio wyświetlone treści mogą być buforowane i dostępne przez ograniczony czas w trybie offline.',
      ),
    },
  },
} as const;

export default faq;
