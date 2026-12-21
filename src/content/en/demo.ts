const demo = {
  noticeTitle: 'This is a demo',
  noticeBody:
    'All people, cases and drug advice here are made up or generated, and none of it is medical advice. Do not enter real patient or personal data. You work in a private copy that is deleted after 2 hours without use, or 6 hours after it was created at the latest.',
  noticeAccept: 'I understand',
  enterAsDoctor: 'Enter as a doctor',
  enterAsAdmin: 'Enter as an admin',
  orSignIn: 'or sign in with an account',
  section: 'Demo',
  openAsDoctor: 'Open a second window as a doctor',
  openAsAdmin: 'Open a second window as an admin',
  failed: 'Something went wrong. Try again.',
  codeTitle: 'Your recovery code',
  codeBody:
    'Save it now, it is not shown again. It is the only way to reset your password, because the demo sends no mail.',
  codeSaved: 'I saved it',
  enterCode: 'Enter your recovery code',
  recoveryCode: 'Recovery code',
  answer: 'Answer',
  hint: (answer: string) => `Demo hint: ${answer}`,
  newPassword: 'New password',
  next: 'Next',
  setPassword: 'Set new password',
  full: 'The demo is full, try again later.',
  rateLimited: 'Too many new demo sessions, try again later.',
  recoveryWrong: 'The username or the recovery answer is wrong.',
  sessionMissing: 'The demo session expired. Enter the demo again.',
  tooManyAttempts: 'Too many attempts, try again later.',
};

export default demo;
