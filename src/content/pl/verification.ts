const verification = {
  edit: 'Edytuj zgłoszenie',
  cancelRequest: 'Anuluj zgłoszenie',
  licenseInvalid:
    'Użyj co najmniej 3 liter lub cyfr; dozwolone są spacje, kropki, ukośniki i myślniki.',
  pageTitle: 'Weryfikacja',
  status: {
    none: 'Niezweryfikowany',
    pending: 'Oczekuje na rozpatrzenie',
    verified: 'Zweryfikowany',
    rejected: 'Odrzucony',
  },
  intro:
    'Wyślij swoje uprawnienia do moderatora. Gdy je zatwierdzi, Twoje konto zostanie oznaczone jako zweryfikowane.',
  pendingMessage:
    'Moderator rozpatrzy Twoje zgłoszenie. W międzyczasie możesz normalnie korzystać z aplikacji.',
  verifiedMessage: 'Moderator zatwierdził Twoje uprawnienia.',
  rejectedMessage: (reason: string) =>
    `Zgłoszenie zostało odrzucone: ${reason}. Popraw dane i wyślij je ponownie.`,
  openDetails: 'Szczegóły',
  banner: {
    none: 'Wyślij swoje uprawnienia do moderatora, aby zostać zweryfikowanym.',
    pending: 'Moderator rozpatruje Twoje zgłoszenie.',
    verified: 'Moderator zatwierdził Twoje uprawnienia.',
    rejected: 'Zgłoszenie odrzucono. Otwórz szczegóły, aby wysłać je ponownie.',
  },
  formTitle: 'Twoje uprawnienia',
  institution: 'Placówka',
  institutionHint: 'Miejsce pracy, na przykład szpital lub przychodnia.',
  credentials: 'Tytuł i specjalizacja',
  credentialsHint: 'Na przykład: lek. med., kardiologia.',
  licenseNumber: 'Numer prawa wykonywania zawodu',
  note: 'Notatka dla moderatora (opcjonalnie)',
  required: 'To pole jest wymagane.',
  submit: 'Wyślij do weryfikacji',
  resubmit: 'Wyślij ponownie',
  submitFailed: 'Nie udało się wysłać zgłoszenia. Spróbuj ponownie.',
  details: 'Wysłane dane',
  moderation: {
    title: 'Zgłoszenia weryfikacyjne',
    history: 'Ostatnie decyzje',
    approved: 'zatwierdzone',
    rejected: 'odrzucone',
    decidedBy: (name: string, date: string) => `${name}, ${date}`,
    empty: 'Brak zgłoszeń oczekujących na weryfikację.',
    license: (value: string) => `Numer uprawnień: ${value}`,
    institution: (value: string) => `Placówka: ${value}`,
    credentials: (value: string) => `Uprawnienia: ${value}`,
    note: (value: string) => `Notatka: ${value}`,
    reason: 'Powód (wymagany przy odrzuceniu)',
    reviewFailed:
      'Decyzja nie została zapisana. Zgłoszenie mogło się zmienić, więc odświeżyliśmy listę.',
    approve: 'Zatwierdź',
    reject: 'Odrzuć',
  },
} as const;

export default verification;
