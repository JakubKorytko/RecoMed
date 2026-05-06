import { merge } from '@src/content/helpers';
import values from '@src/values';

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
        // TODO: Verify
        `${values.appName} stosuje szyfrowanie end-to-end dla komunikacji, szyfrowanie AES-256 dla danych przechowywanych oraz utrzymuje infrastrukturę zgodną z HIPAA.`,
        // TODO: Verify
        'Nie sprzedajemy Twoich danych i regularnie przeprowadzamy audyty bezpieczeństwa.',
      ),
    },
    howToGetVerifiedAsAPhysician: {
      question: 'Jak mogę zostać zweryfikowanym lekarzem?',
      answer: merge(
        // TODO: Verify
        'Podczas rejestracji podaj numer swojej licencji medycznej, NPI oraz dane instytucji.',
        // TODO: Verify
        'Nasz zespół zwykle weryfikuje poświadczenia w ciągu 24–48 godzin; otrzymasz e-mail po zakończeniu weryfikacji.',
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
        // TODO: Verify
        'Na dowolnym przypadku, dyskusji lub wiadomości kliknij menu (trzy kropki) i wybierz "Zgłoś".',
        // TODO: Verify
        'Opisz problem - nasz zespół moderacji rozpatrzy zgłoszenie w ciągu 24 godzin.',
      ),
    },
    howToDeleteMyAccount: {
      question: 'Jak mogę usunąć moje konto?',
      answer: merge(
        // TODO: Verify
        'Przejdź do Profil > Prywatność i Bezpieczeństwo > Usuń Konto.',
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
