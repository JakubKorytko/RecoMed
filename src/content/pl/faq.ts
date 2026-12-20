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
        'Hasła są przechowywane w postaci hasza, dostęp jest sprawdzany przy każdym żądaniu, a próby logowania mają limity.',
        'Wiadomości nie są szyfrowane end-to-end, więc nie udostępniaj danych umożliwiających identyfikację pacjenta.',
        `${values.appName} nie sprzedaje Twoich danych.`,
      ),
    },
    howToGetVerifiedAsAPhysician: {
      question: 'Jak mogę zostać zweryfikowanym lekarzem?',
      answer: merge(
        'Wejdź w Profil > Weryfikacja i wyślij placówkę, uprawnienia oraz numer prawa wykonywania zawodu.',
        'Moderator rozpatrzy zgłoszenie i zatwierdzi je lub odrzuci, a wynik zobaczysz na tej samej stronie.',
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
        'Przejdź do Profil > Prywatność i bezpieczeństwo > Usuń konto.',
        'Ta akcja jest trwała: Twoje dane osobowe są usuwane, a to, co opublikowałeś, zostaje pod nazwą "Deleted user".',
      ),
    },
    canIUseRecoMedOffline: {
      question: `Czy mogę używać ${values.appName} offline?`,
      answer: merge(
        `${values.appName} wymaga połączenia z internetem do działania.`,
      ),
    },
  },
} as const;

export default faq;
