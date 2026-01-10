import { merge } from '@src/content/helpers';
import values from '@src/values';

const faq = {
  title: 'Często zadawane pytania',
  questions: {
    howToShareMedicalCase: {
      question: 'Jak mogę udostępnić przypadek medyczny?',
      answer: merge(
        'Kliknij przycisk "+" na karcie Cases lub użyj szybkiego działania "Nowy przypadek" na ekranie głównym.',
        'Wypełnij szczegóły pacjenta (de-identyfikowane), objawy i dowolne istotne obrazy medyczne.',
        'Twój przypadek będzie widoczny dla innych zweryfikowanych lekarzy.',
      ),
    },
    howIsMyDataProtected: {
      question: 'Jak moje dane są chronione?',
      answer: merge(
        `${values.appName} używa szyfrowania end-to-end dla wszystkich komunikacji, szyfrowania AES-256 dla danych przechowywanych i utrzymuje infrastrukturę zgodną z HIPAA.`,
        'Nigdy nie sprzedajemy Twoich danych i regularnie przeprowadzamy audyty bezpieczeństwa.',
      ),
    },
    howToGetVerifiedAsAPhysician: {
      question: 'Jak mogę zostać zweryfikowanym lekarzem?',
      answer: merge(
        'Podczas rejestracji, podaj swoją licencję medyczną, NPI i szczegóły instytucji.',
        'Nasz zespół weryfikuje poświadczenia w ciągu 24-48 godzin. Otrzymasz e-mail po zweryfikowaniu.',
      ),
    },
    canIUseRecoMedForOfficialMedicalAdvice: {
      question: `Czy mogę używać ${values.appName} do oficjalnych porad medycznych?`,
      answer: merge(
        `${values.appName} jest przeznaczony dla współpracy i edukacji, nie do świadczenia oficjalnych porad medycznych.`,
        'Wszystkie decyzje medyczne pozostają na odpowiedzialności lekarza leczącego. Zawsze używaj profesjonalnego rozumienia.',
      ),
    },
    howToMessageAnotherPhysician: {
      question: 'Jak mogę wysłać wiadomość innemu lekarzowi?',
      answer: merge(
        'Otwórz profil innego lekarza, klikając na jego nazwę lub awatar w dowolnym miejscu aplikacji, a następnie kliknij "Wiadomość".',
        'Możesz również znaleźć lekarzy w karcie "Społeczność" lub rozpocząć rozmowę z nich z karty "Wiadomości".',
      ),
    },
    whatShouldIDoIfISeeInappropriateContent: {
      question: 'Co powinienem zrobić, jeśli widzę nieodpowiednie treści?',
      answer: merge(
        'Kliknij menu z trzema kropkami na dowolnym przypadku, dyskusji lub wiadomości i wybierz "Zgłoś".',
        'Opisz problem i nasz zespół moderacji przegląda go w ciągu 24 godzin.',
      ),
    },
    howToDeleteMyAccount: {
      question: 'Jak mogę usunąć moje konto?',
      answer: merge(
        'Przejdź do Profil > Prywatność i Bezpieczeństwo > Usuń Konto.',
        'Zauważ, że ta akcja jest stała i usunie wszystkie Twoje przypadki, dyskusje i wiadomości.',
      ),
    },
    canIUseRecoMedOffline: {
      question: `Czy mogę używać ${values.appName} offline?`,
      answer: merge(
        `${values.appName} wymaga połączenia internetowego do działania.`,
        'Jednak wcześniej widokane treści mogą być buforowane i dostępne w ograniczonym czasie offline.',
      ),
    },
  },
} as const;

export default faq;
