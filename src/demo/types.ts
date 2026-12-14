type RecoveryCodeGateProps = {
  /** The form stays on screen until there is a code to show. */
  code: string | null;
  username: string;
  children: React.ReactNode;
};

export type { RecoveryCodeGateProps };
