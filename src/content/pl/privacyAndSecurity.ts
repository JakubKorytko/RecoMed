import { merge, squash } from '@src/content/helpers';
import formatDateAndTime from '@src/utils/formatDateAndTime';
import values from '@src/values';
import meta from './meta';
import type { APITypes } from '@api';

const { _ } = squash;

const privacyAndSecurity = {
  privacy: 'Prywatność',
  security: 'Bezpieczeństwo',
  dataManagement: 'Zarządzanie danymi',
  deleteAccount: 'Usuń konto',
  twoFactorAuthentication: 'Dwuskładnikowe uwierzytelnianie',
  activeSessions: 'Aktywne sesje',
  yourDataIsProtected: 'Twoje dane są chronione',
  yourDataIsProtectedMessage: merge(
    `${values.appName} używa standardowych praktyk szyfrowania i bezpieczeństwa, aby chronić Twoje dane.`,
    'Jesteśmy zgodni z HIPAA i nigdy nie sprzedajemy Twoich danych osobowych.',
  ),
  changePassword: 'Zmień hasło',
  changePasswordMessage:
    'Link resetowania hasła zostanie wysłany na Twoją pocztę elektroniczną.',
  emailSent: 'Email wysłany',
  emailSentMessage:
    'Sprawdź swoją pocztę elektroniczną na link resetowania hasła.',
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
  sessionsEndedMessage: 'Wszystkie inne sesje zostały wylogowane.',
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
  deleteAccountConfirmationTitle: 'Wymagana potwierdzenie',
  deleteAccountConfirmationContact: `Prosimy skontaktować się z ${values.email.support}, aby zakończyć usunięcie konta.`,
  settingUpdated: 'Ustawienie zaktualizowane',
  settingUpdatedMessage: (setting: string, enabled: boolean) =>
    `${setting} została ${enabled ? 'włączona' : 'wyłączona'}.`,
  cancel: 'Anuluj',
  sendLink: 'Wyślij link',
  ok: 'OK',
  signOutAll: 'Wyloguj wszystkie',
  auditAndRetentionTitle: 'Audyt i retencja',
  auditAndRetentionMessage: merge(
    'Działania kliniczne na przypadkach są zapisywane jako strukturalne zdarzenia audytowe (kto, co, kiedy i jakie zmiany).',
    'Usuwanie przypadków korzysta z soft-delete, aby zachować historię audytu, a rekordy z blokadą prawną są pomijane przez retencje.',
  ),
  consentAndDeidentificationMessage: merge(
    'Rekordy przypadków zawierają flagi zgody na udostępnianie oraz anonimizacji do celów zgodności i kontrolowanego udostępniania.',
    'Użytkownicy admin/compliance mogą eksportować raporty zgodności przypadku, jeśli mają uprawnienia.',
  ),
} as const;

export default privacyAndSecurity;
