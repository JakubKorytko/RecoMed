const login = {
  usernameRequired: 'Username is required',
  passwordRules: {
    length: 'At least 8 characters',
    upper: 'An uppercase letter',
    lower: 'A lowercase letter',
    digit: 'A digit',
    special: 'A special character',
  },
  passwordRequirements: 'The password does not meet all the rules.',
  confirmPassword: 'Confirm password',
  passwordsDoNotMatch: 'Passwords do not match.',
  passwordRequired: 'Password is required',
  couldNotSignIn: 'Could not sign in. Check credentials and try again.',
  tooManyAttempts: 'Too many attempts. Wait a while and try again.',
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
