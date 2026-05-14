type LoginFieldErrors = {
  username?: string;
  password?: string;
};

type LoginFormProps = {
  username: string;
  password: string;
  submitting: boolean;
  fieldErrors: LoginFieldErrors;
  formError: string | null;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => void;
};

export type { LoginFieldErrors, LoginFormProps };
