type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
  newPasswordConfirm: string;
};

type PasswordResetRequest = {
  email: string;
};

type PasswordResetConfirmRequest = {
  uid: string;
  token: string;
  newPassword: string;
  newPasswordConfirm: string;
};

type DeleteAccountRequest = {
  password: string;
  secret?: string;
};

export type {
  ChangePasswordRequest,
  PasswordResetRequest,
  PasswordResetConfirmRequest,
  DeleteAccountRequest,
};
