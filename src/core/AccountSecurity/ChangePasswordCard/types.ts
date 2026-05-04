type ChangePasswordErrors = {
  currentPassword?: string;
  newPassword?: string;
  newPasswordConfirm?: string;
  formError?: string | null;
};

export type { ChangePasswordErrors };
