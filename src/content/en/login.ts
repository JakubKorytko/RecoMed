const login = {
  usernameRequired: 'Username is required',
  passwordRules:
    'At least 8 characters, not only digits and not a common password.',
  confirmPassword: 'Confirm password',
  passwordsDoNotMatch: 'Passwords do not match.',
  passwordRequired: 'Password is required',
  couldNotSignIn: 'Could not sign in. Check credentials and try again.',
  yourAccountIsPermanentlyBanned: (reason: string) => {
    return `Your account is permanently banned.${reason ? ` Reason: ${reason}` : ''}`;
  },
  yourAccountIsBanned: (reason: string, until: string) => {
    return `Your account is banned.${until ? ` Until: ${until}.` : ''}${reason ? ` Reason: ${reason}` : ''}`;
  },
  signingIn: 'Signing in...',
  signIn: 'Sign in',
  couldNotCreateAccount: 'Could not create account. Please try again.',
  emailRequired: 'Email is required',
  createAccount: 'Create account',
  creatingAccount: 'Creating account...',
  backToLogin: 'Back to login',
  createYourAccount: 'Create your account',
  signInToContinue: 'Sign in to continue',
  signInInviteOnly:
    'Sign in with the credentials provided for this environment.',
};

export default login;
