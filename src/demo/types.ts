type RecoveryCodeGateProps = {
  /** The form stays on screen until there is a code to show. */
  code: string | null;
  username: string;
  /** Wraps the code in its own card when the gate is not inside one. */
  framed?: boolean;
  /** Runs once the server has the confirmation, instead of going to the login screen. */
  onConfirmed?: () => Promise<void>;
  children: React.ReactNode;
};

export type { RecoveryCodeGateProps };
