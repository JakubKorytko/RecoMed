import { merge, squash } from '@src/content/helpers';
import values from '@src/values';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';

const lastUpdated = '1 stycznia 2026' as const;

const { _, guard } = squash;

const privacyAndPolicy = {
  title: 'Polityka prywatności',
  lastUpdated: `Ostatnia aktualizacja: ${lastUpdated}`,
  introduction: merge(
    `${values.appName} ("my", "nas", "nasze") zobowiązuje się chronić Twoją prywatność.`,
    'Niniejsza Polityka prywatności wyjaśnia, w jaki sposób zbieramy, wykorzystujemy, udostępniamy i chronimy Twoje informacje podczas korzystania z naszej platformy do współpracy medycznej.',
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
    'Zbieramy informacje, które podajesz bezpośrednio:',
    _,
    '• Dane konta (imię i nazwisko, adres e-mail, dane uwierzytelniające)',
    '• Dane zawodowe (placówka, specjalizacja, doświadczenie)',
    '• Treści tworzone przez Ciebie (przypadki, dyskusje, komentarze)',
    '• Wiadomości wysyłane do innych lekarzy',
    '• Zdjęcie profilowe i ustawienia konta',
    guard(
      squash(
        _,
        'Zbieramy także dane automatycznie:',
        '• Informacje o urządzeniu i identyfikatory urządzenia',
        '• Logi i statystyki użycia',
        '• Dane lokalizacji (wyłącznie za Twoją zgodą)',
      ),
      shouldShowBoldStatements('collect'),
    ),
  ),
  howWeUseYourInformation: squash(
    'Wykorzystujemy Twoje informacje w celach:',
    _,
    '• Świadczenia i utrzymania usług',
    '• Ułatwiania współpracy między lekarzami',
    // TODO: Verify
    '• Weryfikacji kwalifikacji zawodowych',
    // TODO: Verify
    '• Wysyłania powiadomień o aktywności',
    '• Ulepszania platformy i funkcji',
    '• Zapewnienia bezpieczeństwa oraz przeciwdziałania nadużyciom',
    '• Wywiązywania się z obowiązków prawnych',
    // TODO: Verify
    '• Przekazywania ważnych informacji i aktualizacji',
  ),
  informationSharing: squash(
    'Komu możemy udostępniać informacje:',
    _,
    '• Innym zweryfikowanym lekarzom (zgodnie z Twoimi ustawieniami prywatności).',
    '• Dostawcom usług wspierającym działanie platformy (np. hosting, przetwarzanie płatności).',
    '• Organom ścigania lub innym władzom, gdy wymaga tego obowiązujące prawo.',
    '• Instytucjom badawczym (wyłącznie dane zanonimizowane).',
    _,
    'Nie sprzedajemy Twoich danych osobowych.',
    'Nie udostępniamy danych pacjenta innym podmiotom.',
    'Nie wykorzystujemy Twoich danych do celów reklamowych.',
  ),
  dataSecurity: squash(
    'Wdrażamy środki bezpieczeństwa technicznego i organizacyjnego:',
    _,
    '• Szyfrowanie end-to-end dla wiadomości',
    '• Szyfrowanie AES-256 dla przechowywanych danych',
    '• Infrastrukturę utrzymywaną w standardach zgodności (np. HIPAA tam, gdzie ma zastosowanie)',
    '• Regularne audyty bezpieczeństwa i testy penetracyjne',
    '• Obsługę uwierzytelniania wieloskładnikowego (MFA)',
    '• Automatyczne wylogowanie po okresie bezczynności',
    '• Bezpieczne centra danych z całodobowym monitoringiem',
  ),
  yourRights: squash(
    'Masz następujące prawa dotyczące swoich danych osobowych:',
    _,
    '• Prawo dostępu do swoich danych',
    '• Prawo do sprostowania nieprawidłowych danych',
    '• Prawo do usunięcia konta i danych',
    '• Prawo do eksportu danych w formacie przenośnym',
    '• Prawo do sprzeciwu wobec nieistotnych komunikacji',
    '• Prawo do ograniczenia przetwarzania danych',
    '• Prawo do sprzeciwu wobec zautomatyzowanych decyzji',
    _,
    'Aby zrealizować powyższe prawa, odwiedź Ustawienia > Prywatność i Bezpieczeństwo lub skontaktuj się z naszym zespołem pomocy technicznej.',
  ),
  dataRetention: squash(
    'Okres przechowywania danych:',
    _,
    '• Aktywne konta: dane przechowywane tak długo, jak konto jest aktywne',
    // TODO: Verify
    '• Usunięte konta: dane przechowywane przez okres do 30 dni w celu ewentualnego przywrócenia.',
    '• Wymogi prawne: okresy przechowywania zgodne z obowiązującymi przepisami',
    // TODO: Verify
    '• Dane zanonimizowane: mogą być przechowywane długoterminowo w celach badawczych',
    _,
    '• Możesz żądać usunięcia danych, kontaktując się z pomocą techniczną.',
  ),
  updatesToThisPolicy: squash(
    'Aktualizacje Polityki prywatności:',
    _,
    '• Powiadomimy Cię o istotnych zmianach.',
    '• Kontynuowanie korzystania z usług po wprowadzeniu zmian oznacza akceptację zaktualizowanej polityki.',
    '• Jeśli nie zgadzasz się ze zmianami, możesz zaprzestać korzystania z usług.',
    _,
    '• Poprzednie wersje polityki są dostępne na życzenie.',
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
