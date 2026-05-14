import { merge, squash } from '@src/content/helpers';
import formatDateAndTime from '@src/utils/formatDateAndTime';
import values from '@src/values';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';
import meta from './meta';
import type { APITypes } from '@api';

const { _, ifElse } = squash;

const privacyAndSecurity = {
  privacy: 'Prywatność',
  security: 'Bezpieczeństwo',
  dataManagement: 'Zarządzanie danymi',
  deleteAccount: 'Usuń konto',
  twoFactorAuthentication: 'Dwuskładnikowe uwierzytelnianie',
  activeSessions: 'Aktywne sesje',
  yourDataIsProtected: 'Twoje dane są chronione',
  yourDataIsProtectedMessage: merge(
    `${values.appName} stosuje standardowe praktyki szyfrowania i bezpieczeństwa w celu ochrony Twoich danych.`,
    ifElse(
      'W niektórych jurysdykcjach utrzymujemy zgodność z wymaganiami takimi jak HIPAA;',
      'Nigdy',
      shouldShowBoldStatements('hipaa'),
    ),
    'nie sprzedajemy Twoich danych osobowych.',
  ),
  changePassword: 'Zmień hasło',
  changePasswordMessage:
    'Link resetowania hasła zostanie wysłany na Twoją pocztę elektroniczną.',
  changePasswordCurrentPasswordRequired: 'Obecne hasło jest wymagane.',
  changePasswordNewPasswordRequired: 'Nowe hasło jest wymagane.',
  changePasswordConfirmPasswordRequired: 'Potwierdź swoje nowe hasło.',
  changePasswordPasswordsDoNotMatch: 'Hasła nie są zgodne.',
  changePasswordFailed: 'Nie udało się zmienić hasła. Spróbuj ponownie.',
  emailSent: 'E-mail wysłany',
  emailSentMessage:
    'Sprawdź swoją skrzynkę pocztową - wysłaliśmy link do resetowania hasła.',
  activeSessionsHeader: 'Jesteś obecnie zalogowany na:',
  activeSessionsItem: ({
    device,
    location,
    time,
    isCurrentSession,
  }: APITypes.User.ActiveSession) =>
    merge(
      `${device}`,
      `• ${isCurrentSession ? 'Bieżąca sesja' : formatDateAndTime(time, 'relativeDateLong', meta.locale)}`,
      `• ${location}`,
    ),
  sessionsEnded: 'Sesje zakończone',
  sessionsEndedMessage: 'Wszystkie pozostałe sesje zostały wylogowane.',
  biometricLoginMessage: 'Użyj Face ID lub odcisku palca do logowania',
  allowMessages: 'Zezwól na wiadomości',
  allowMessagesMessage: 'Otrzymuj wiadomości od dowolnego lekarza',
  showActivity: 'Pokaż aktywność',
  showActivityMessage: 'Wyświetlaj swoje przypadki i dyskusje publicznie',
  deleteAccountMessage: 'Trwale usuń swoje konto i wszystkie dane',
  pageTitle: 'Prywatność & Bezpieczeństwo',
  showOnlineStatus: 'Pokaż status online',
  showOnlineStatusMessage: 'Pozwól innym widzieć, kiedy jesteś online',
  onlineStatusVisibility: 'Widoczność statusu online',
  directMessages: 'Wiadomości bezpośrednie',
  publicActivity: 'Aktywność publiczna',
  changePasswordDescription: 'Aktualizuj swoje hasło',
  biometricLogin: 'Logowanie biometryczne',
  biometricLoginToggle: 'Logowanie biometryczne',
  twoFactorAuthenticationToggle: 'Dwuskładnikowe uwierzytelnianie',
  activeSessionsDescription:
    'Zarządzaj urządzeniami, na których jesteś zalogowany',
  activeSessionsValue: (count: number) =>
    `${count} ${count === 1 ? 'urządzenie' : 'urządzenia'}`,
  deleteAccountTitle: 'Usuń konto',
  deleteAccountConfirmationMessage: squash(
    'Ta akcja nie może zostać cofnięta. Wszystkie Twoje dane zostaną trwale usunięte, w tym:',
    _,
    '• Twój profil',
    _,
    '• Wszystkie przypadki i dyskusje',
    _,
    '• Wiadomości i komentarze',
    _,
    '• Reputacja i wkład',
  ),
  deleteAccountConfirmationTitle: 'Wymagane potwierdzenie',
  deleteAccountConfirmationContact: `Aby dokończyć usuwanie konta, skontaktuj się z: ${values.email.support}.`,
  settingUpdated: 'Ustawienie zaktualizowane',
  settingUpdatedMessage: (setting: string, enabled: boolean) =>
    `${setting} zostało ${enabled ? 'włączone' : 'wyłączone'}.`,
  cancel: 'Anuluj',
  sendLink: 'Wyślij link',
  ok: 'OK',
  signOutAll: 'Wyloguj wszystkie',
  auditAndRetentionTitle: 'Audyt i retencja',
  auditAndRetentionMessage: merge(
    'Działania kliniczne na przypadkach są zapisywane jako zdarzenia audytowe (kto, co, kiedy i jakie zmiany).',
    'Usuwanie przypadków odbywa się przy użyciu mechanizmu soft-delete (miękkie usuwanie), aby zachować historię audytu, a rekordy objęte blokadą prawną mogą być wyłączone z automatycznej retencji.',
  ),
  consentAndDeidentificationMessage: merge(
    'Rekordy przypadków zawierają oznaczenia zgody na udostępnianie oraz informacje o anonimizacji, wykorzystywane do celów zgodności i kontrolowanego udostępniania.',
    'Użytkownicy z rolami administracyjnymi lub ds. zgodności mogą eksportować raporty zgodności przypadku wyłącznie jeśli posiadają odpowiednie uprawnienia.',
  ),
} as const;

export default privacyAndSecurity;
