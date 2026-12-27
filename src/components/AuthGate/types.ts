type GuardArgs = {
  pathname: string;
  isAuthRoute: boolean;
  isProfileComplete: boolean | undefined;
  needsRecoveryCode?: boolean;
};

export type { GuardArgs };
