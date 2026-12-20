type DeleteAccountErrors = {
  password?: string;
  secret?: string;
  formError?: string | null;
};

type RecoveryQuestion = { question: string | null; hint: string | null };

export type { DeleteAccountErrors, RecoveryQuestion };
