import type { APITypes } from '@api';

type VerificationContentProps = {
  verification: APITypes.User.VerificationStatus;
  submitting: boolean;
  formError: string | null;
  onCancel: () => void;
  onSubmit: (submission: APITypes.User.VerificationSubmission) => void;
};

type VerificationFormProps = Pick<
  VerificationContentProps,
  'submitting' | 'formError' | 'onSubmit'
> & {
  initial: VerificationContentProps['verification'];
  status: VerificationContentProps['verification']['status'];
};

export type { VerificationFormProps, VerificationContentProps };
