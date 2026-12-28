import type { BanDuration } from '#app/Moderation/shared.types';

const moderation = {
  adminRoleManagementTitle: 'Zarządzanie rolami administracyjnymi',
  userManagementTitle: 'Zarządzanie użytkownikami',
  searchUsersByNameSpecHospital:
    'Szukaj użytkowników po imieniu/specjalizacji/szpitalu',
  roleChangeHistoryTitle: 'Historia zmian roli',
  noRoleChanges: 'Nie znaleziono żadnych zmian roli.',
  changedBy: (name: string) => `Zmieniono przez: ${name}`,
  at: (date: string) => `W dniu: ${date}`,
  failedToUpdateUserRole: (userId: number) =>
    `Nie udało się zaktualizować roli użytkownika #${userId}.`,
  updatedUserRole: (userId: number, role: string) =>
    `Zmieniono rolę użytkownika #${userId} na ${role}.`,
  userBanManagementTitle: 'Zarządzanie banami użytkowników',
  banHistoryTitle: 'Historia banów',
  noBanActionsRecorded: 'Nie znaleziono żadnych akcji związanych z banami.',
  bannedBy: (name: string) => `Zbanowany przez: ${name}`,
  bannedUntil: (date: string) => `Do: ${date}`,
  durationName: (code: string) =>
    ({
      none: 'Brak',
      '1w': '1 tydzień',
      '2w': '2 tygodnie',
      '1m': '1 miesiąc',
      '3m': '3 miesiące',
      permanent: 'Na stałe',
    })[code] ?? code,
  banActionName: (action: string) =>
    ({ banned: 'Zbanowano', unbanned: 'Odbanowano' })[action] ?? action,
  banDuration: (code: string) => `Czas trwania: ${code}`,
  banReasonLabel: 'Powód bana (co najmniej 3 znaki)',
  banReason: (reason: string) => `Powód: ${reason}`,
  bannedAt: (date: string) => `Zbanowano dnia: ${date}`,
  openReportsTitle: 'Otwarte zgłoszenia',
  noOpenReports: 'Brak otwartych zgłoszeń.',
  targetTypes: {
    case: 'Przypadek',
    discussion: 'Dyskusja',
    case_comment: 'Komentarz do przypadku',
    discussion_reply: 'Odpowiedź w dyskusji',
    profile: 'Profil',
    message: 'Wiadomość',
  },
  reportReason: (reason: string) => `Powód zgłoszenia: ${reason}`,
  author: (name: string) => `Autor: ${name}`,
  reference: (url: string) => `Odnośnik: ${url}`,
  snapshot: (content: string) => `Zrzut: ${content}`,
  details: (details: string) => `Szczegóły: ${details}`,
  removalReason: 'Uzasadnienie decyzji (co najmniej 3 znaki)',
  category: 'Kategoria (opcjonalnie)',
  removeContent: 'Usuń zawartość',
  removeContentAfterReport: 'Usuń treść po zgłoszeniu',
  rejectReport: 'Odrzuć zgłoszenie',
  banAuthorAfterRemove: 'Zablokuj autora po usunięciu:',
  unBan: 'Odbanuj',
  chooseBanDuration: 'Czas blokady:',
  banUser: 'Zbanuj użytkownika',
  unBanUser: 'Odbanuj użytkownika',
  noUsersFound: 'Nie znaleziono żadnych użytkowników.',
  typeAQuery: 'Wpisz zapytanie, żeby wyszukać użytkowników',
  banFor: (duration: string) => `Zbanuj na: ${duration}`,
  isBanned: (
    isBannedPermanently: boolean,
    bannedUntil: string | undefined | null,
  ) =>
    isBannedPermanently || bannedUntil
      ? `Zbanowano (${isBannedPermanently ? 'na stałe' : bannedUntil})`
      : 'Nie zbanowano',
  moderationTitle: 'Moderacja',
  moderationAction: 'Akcja moderacji',
  reviewerAccessTitle: 'Tylko dla moderatorów',
  youDoNotHaveReviewerAccess:
    'Ta sekcja jest dla moderatorów i administratorów.',
  noHistoryYet: 'Historia jest pusta.',
  removalHistoryTitle: 'Historia usunięć',
  noResolvedReportsYet: 'Nie znaleziono żadnych rozwiązanych zgłoszeń.',
  resolutionAction: (action: string) => `Akcja: ${action}`,
  resolutionReason: (reason: string) => `Powód: ${reason}`,
  resolutionCategory: (category: string) => `Kategoria: ${category}`,
  reviewedAt: (date: string) => `Sprawdzono dnia: ${date}`,
  banOrNot: (duration: BanDuration | '') =>
    duration ? `Ban na ${duration}` : 'Brak bana',
  currentRole: 'Aktualna rola',
  roleNames: {
    physician: 'Lekarz',
    specialist: 'Specjalista',
    resident: 'Rezydent',
    admin: 'Administrator',
    moderator: 'Moderator',
    support_staff: 'Obsługa',
  },
  resolutionActionNames: {
    banned: 'Zablokowano użytkownika',
    removed: 'Usunięto treść',
    rejected: 'Odrzucono zgłoszenie',
  },
};

export default moderation;
