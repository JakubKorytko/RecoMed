const login = {
  usernameRequired: 'Nazwa użytkownika jest wymagana',
  passwordRules: {
    length: 'Co najmniej 8 znaków',
    upper: 'Duża litera',
    lower: 'Mała litera',
    digit: 'Cyfra',
    special: 'Znak specjalny',
  },
  passwordRequirements: 'Hasło nie spełnia wszystkich wymagań.',
  confirmPassword: 'Powtórz hasło',
  passwordsDoNotMatch: 'Hasła nie są takie same.',
  passwordRequired: 'Hasło jest wymagane',
  couldNotSignIn: 'Nie można się zalogować. Sprawdź dane i spróbuj ponownie.',
  tooManyAttempts: 'Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.',
  yourAccountIsPermanentlyBanned: (reason: string) => {
    return `Twoje konto zostało zablokowane na stałe.${reason ? ` Powód: ${reason}` : ''}`;
  },
  yourAccountIsBanned: (reason: string, until: string) => {
    return `Twoje konto jest zablokowane.${until ? ` Do: ${until}.` : ''}${reason ? ` Powód: ${reason}` : ''}`;
  },
  signingIn: 'Trwa logowanie...',
  signIn: 'Zaloguj się',
  couldNotCreateAccount: 'Nie można utworzyć konta. Spróbuj ponownie.',
  emailRequired: 'Adres email jest wymagany',
  createAccount: 'Utwórz konto',
  creatingAccount: 'Tworzenie konta...',
  backToLogin: 'Powrót do logowania',
  createYourAccount: 'Utwórz swoje konto',
  signInToContinue: 'Zaloguj się, aby kontynuować',
  signInInviteOnly: 'Zaloguj się danymi udostępnionymi dla tego środowiska.',
};

export default login;
