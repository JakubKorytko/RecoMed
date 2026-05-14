type ConfirmErrors = {
  newPassword?: string;
  newPasswordConfirm?: string;
  formError?: string | null;
};

type ConfirmResetPasswordProps = {
  normalizedUid: string | undefined;
  normalizedToken: string | undefined;
};

export type { ConfirmErrors, ConfirmResetPasswordProps };
