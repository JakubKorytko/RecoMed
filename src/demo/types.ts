type RecoveryCodeGateProps = {
  /** The form stays on screen until there is a code to show. */
  code: string | null;
  username: string;
  /** Wraps the code in its own card when the gate is not inside one. */
  framed?: boolean;
  children: React.ReactNode;
};

export type { RecoveryCodeGateProps };
