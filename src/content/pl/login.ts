const login = {
  usernameRequired: 'Nazwa użytkownika jest wymagana',
  passwordRules: 'Co najmniej 8 znaków, nie same cyfry i nie popularne hasło.',
  confirmPassword: 'Powtórz hasło',
  passwordsDoNotMatch: 'Hasła nie są takie same.',
  passwordRequired: 'Hasło jest wymagane',
  couldNotSignIn: 'Nie można się zalogować. Sprawdź dane i spróbuj ponownie.',
  yourAccountIsPermanentlyBanned: (reason: string) => {
    return `Twój konto zostało zablokowane na stałe.${reason ? ` Powód: ${reason}` : ''}`;
  },
  yourAccountIsBanned: (reason: string, until: string) => {
    return `Twój konto jest zablokowane.${until ? ` Do: ${until}.` : ''}${reason ? ` Powód: ${reason}` : ''}`;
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
