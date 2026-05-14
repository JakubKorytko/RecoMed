type ChangePasswordErrors = {
  currentPassword?: string;
  newPassword?: string;
  newPasswordConfirm?: string;
  formError?: string | null;
};

type ChangePasswordFormProps = {
  currentPassword: string;
  newPassword: string;
  newPasswordConfirm: string;
  changeSubmitting: boolean;
  changeErrors: ChangePasswordErrors;
  onCurrentPasswordChange: (value: string) => void;
  onNewPasswordChange: (value: string) => void;
  onNewPasswordConfirmChange: (value: string) => void;
  onSubmit: () => Promise<void>;
};

export type { ChangePasswordErrors, ChangePasswordFormProps };
