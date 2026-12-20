import type { APITypes } from '@api';

type VerificationContentProps = {
  verification: APITypes.User.VerificationStatus;
  submitting: boolean;
  formError: string | null;
  onSubmit: (submission: APITypes.User.VerificationSubmission) => void;
};

export type { VerificationContentProps };
