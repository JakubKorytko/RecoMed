type RegisterFieldErrors = {
  username?: string;
  email?: string;
  password?: string;
  passwordConfirm?: string;
};

type RegisterFormProps = {
  username: string;
  email: string;
  password: string;
  passwordConfirm: string;
  submitting: boolean;
  fieldErrors: RegisterFieldErrors;
  formError: string | null;
  onUsernameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onPasswordConfirmChange: (value: string) => void;
  onSubmit: () => void;
};

export type { RegisterFieldErrors, RegisterFormProps };
