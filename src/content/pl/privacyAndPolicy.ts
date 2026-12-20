import { squash, merge } from '@src/content/helpers';
import values from '@src/values';
import { isDemo } from '@src/utils/featureFlags';

const lastUpdated = '20 grudnia 2026' as const;

const { _, guard } = squash;

const privacyAndPolicy = {
  title: 'Polityka prywatności',
  lastUpdated: `Ostatnia aktualizacja: ${lastUpdated}`,
  introduction: merge(
    `${values.appName} ("my", "nas", "nasze") to platforma współpracy dla lekarzy.`,
    'Ta Polityka prywatności wyjaśnia, jakie dane przechowuje aplikacja, do czego służą i kto może je zobaczyć.',
    guard(
      merge(
        'To publiczne demo: każda wizyta dostaje prywatną piaskownicę z przykładowymi danymi, usuwaną po 2 godzinach bez użycia, a najpóźniej po 6 godzinach od utworzenia.',
        'Nie wpisuj prawdziwych danych osobowych ani danych pacjentów. Ten tekst jest przykładem, a nie umową prawną.',
      ),
      isDemo(),
    ),
  ),
  sectionTitles: {
    informationWeCollect: 'Informacje, które zbieramy',
    howWeUseYourInformation: 'Jak używamy Twoich informacji',
    informationSharing: 'Udostępnianie informacji',
    dataSecurity: 'Bezpieczeństwo danych',
    yourRights: 'Twoje prawa',
    dataRetention: 'Przechowywanie danych',
    updatesToThisPolicy: 'Aktualizacje tej polityki',
  },
  informationWeCollect: squash(
    'Przechowujemy informacje, które podajesz:',
    _,
    '• Dane konta (imię i nazwisko, adres e-mail, nazwa użytkownika, hasło)',
    '• Dane zawodowe (placówka, specjalizacja, doświadczenie, opis, zdjęcie)',
    '• Treści tworzone przez Ciebie (przypadki, obrazy, dyskusje, komentarze, zapisane posty)',
    '• Wiadomości wysyłane do innych lekarzy',
    '• Dane weryfikacyjne, jeśli prosisz o weryfikację (placówka, uprawnienia, numer prawa wykonywania zawodu, notatka)',
    '• Twoje ustawienia prywatności',
    _,
    'Zapisujemy też krótką nazwę każdego urządzenia, z którego się logujesz (na przykład "Chrome on Windows"), oraz czas jego ostatniej aktywności, aby pokazać aktywne sesje i status online.',
    'Nie zbieramy Twojej lokalizacji.',
  ),
  howWeUseYourInformation: squash(
    'Używamy Twoich informacji, aby:',
    _,
    '• Udostępniać aplikację i umożliwiać współpracę lekarzy',
    '• Pokazywać Twój profil, przypadki, dyskusje i status online zgodnie z Twoimi ustawieniami',
    '• Umożliwiać moderatorom rozpatrywanie próśb o weryfikację i zgłoszeń',
    '• Dbać o bezpieczeństwo platformy, w tym limity zapytań i moderację',
    '• Obsługiwać wyszukiwanie leków i sprawdzanie interakcji oraz funkcje AI, takie jak rekomendacje do przypadków',
  ),
  informationSharing: squash(
    'Kto widzi Twoje dane:',
    _,
    '• Inni zalogowani lekarze widzą Twój profil, przypadki, dyskusje i komentarze',
    '• Wiadomości widzą uczestnicy rozmowy oraz administratorzy',
    '• Moderatorzy i administratorzy widzą zgłoszenia oraz prośby o weryfikację',
    _,
    'Tekst wpisany w wyszukiwarce leków trafia do publicznych usług DailyMed i openFDA.',
    'Tekst funkcji AI (takich jak rekomendacje do przypadków i sprawdzanie interakcji) trafia do dostawcy modelu AI skonfigurowanego przez operatora.',
    'Sprawdzanie interakcji wysyła ulotki i nazwy wybranych leków, a rekomendacje wysyłają przypadek, o który pytasz.',
    _,
    'Nie sprzedajemy Twoich danych, a aplikacja nie zawiera reklam.',
  ),
  dataSecurity: squash(
    'Co robi aplikacja, aby chronić Twoje dane:',
    _,
    '• Hasła są przechowywane w postaci hasza i nigdy nie są wyświetlane',
    '• Reguły długości hasła i limity prób logowania',
    '• Dostęp jest sprawdzany przy każdym żądaniu, a wylogowanie kończy sesję na każdym urządzeniu',
    '• Serwery produkcyjne przekierowują na HTTPS',
    '• Przesyłane pliki są skanowane pod kątem złośliwego oprogramowania, gdy serwer ma włączone skanowanie',
    _,
    'Wiadomości nie są szyfrowane end-to-end. Żaden system nie jest idealnie bezpieczny, dlatego nie udostępniaj danych umożliwiających identyfikację pacjenta.',
  ),
  yourRights: squash(
    'Możesz:',
    _,
    '• Edytować swój profil w dowolnej chwili',
    '• Wybrać, czy inni widzą Twój status online i czy mogą do Ciebie pisać (Prywatność i bezpieczeństwo)',
    '• Blokować innych użytkowników',
    '• Usunąć konto (Prywatność i bezpieczeństwo > Usuń konto)',
    _,
    `W pozostałych sprawach napisz na ${values.email.support}.`,
  ),
  dataRetention: squash(
    'Po usunięciu konta:',
    _,
    '• Twój e-mail, nazwa użytkownika, imię i nazwisko, opis, miejsce pracy, specjalizacja, uprawnienia, zgłoszenie weryfikacji, zapisane posty i zdjęcie są usuwane lub zastępowane, a Ty zostajesz wylogowany wszędzie',
    '• Opublikowane przez Ciebie treści mogą pozostać, widoczne jako "Deleted user"',
    _,
    'Dopóki konto istnieje, przechowujemy Twoje dane.',
    guard(
      'W tym demo każda piaskownica i wszystkie jej dane są usuwane po 2 godzinach bez użycia, a najpóźniej po 6 godzinach od utworzenia.',
      isDemo(),
    ),
  ),
  updatesToThisPolicy: squash(
    'Gdy ta polityka się zmieni, nowa wersja zostanie opublikowana na tej stronie wraz z datą.',
    `Dalsze korzystanie z ${values.appName} po zmianie oznacza akceptację zaktualizowanej polityki.`,
  ),
  contactTitle: 'Pytania?',
  contactText:
    'Jeśli masz pytania dotyczące tej Polityki prywatności, skontaktuj się z nami:',
  contactAddress: merge(
    `${values.appName}`,
    values.address.street,
    `${values.address.city}, ${values.address.state} ${values.address.zip}`,
  ),
} as const;

export default privacyAndPolicy;
