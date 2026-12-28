import { merge, squash } from '@src/content/helpers';
import { plural } from '@src/content/pl/helpers';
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
  activeSessions: 'Aktywne sesje',
  yourDataIsProtected: 'Twoje dane są chronione',
  yourDataIsProtectedMessage:
    'Twoje hasło jest przechowywane w formie zahaszowanej i nikt go nie widzi. Konto możesz usunąć w dowolnej chwili z tej strony.',
  showOnlineStatusMessage:
    'Inni widzą Cię jako online, gdy korzystasz z aplikacji. Wyłącz, aby wyglądać na offline.',
  allowMessagesMessage:
    'Gdy wyłączone, inni lekarze nie mogą rozpocząć rozmowy ani wysyłać Ci wiadomości.',
  activeSessionsDescription: 'Urządzenia, które ostatnio używały Twojego konta',
  sessionDescription: ({
    time,
    isCurrentSession,
  }: Pick<APITypes.User.ActiveSession, 'time' | 'isCurrentSession'>) =>
    isCurrentSession
      ? 'To urządzenie, aktywne teraz'
      : `Ostatnia aktywność ${formatDateAndTime(time, 'relativeDateLong', meta.locale)}`,
  changePassword: 'Zmień hasło',
  changePasswordCurrentPasswordRequired: 'Obecne hasło jest wymagane.',
  changePasswordNewPasswordRequired: 'Nowe hasło jest wymagane.',
  changePasswordConfirmPasswordRequired: 'Potwierdź swoje nowe hasło.',
  changePasswordPasswordsDoNotMatch: 'Hasła nie są zgodne.',
  changePasswordFailed: 'Nie udało się zmienić hasła. Spróbuj ponownie.',
  allowMessages: 'Zezwól na wiadomości',
  deleteAccountMessage: 'Trwale usuń swoje konto i wszystkie dane',
  pageTitle: 'Prywatność',
  showOnlineStatus: 'Pokaż status online',
  changePasswordDescription: 'Aktualizuj swoje hasło',
  activeSessionsValue: (count: number) =>
    `${count} ${plural(count, { one: 'urządzenie', few: 'urządzenia', many: 'urządzeń' })}`,
  deleteAccountTitle: 'Usuń konto',
  deleteAccountConfirmationMessage: squash(
    'Ta akcja nie może zostać cofnięta. Wszystkie Twoje dane zostaną trwale usunięte, w tym:',
    _,
    '- Twój profil',
    _,
    '- Wszystkie przypadki i dyskusje',
    _,
    '- Wiadomości i komentarze',
    _,
    '- Reputacja i wkład',
  ),
  deleteAccountConfirmationTitle: 'Wymagane potwierdzenie',
  deleteAccountConfirmationContact: `Aby dokończyć usuwanie konta, skontaktuj się z: ${values.email.support}.`,
  cancel: 'Anuluj',
  ok: 'OK',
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
