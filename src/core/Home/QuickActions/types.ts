type QuickActionsProps = {
  onNewCase: () => void;
  onNewDiscussion: () => void;
  onDrugLookup: () => void;
  /** When false, "New case" is hidden (user role cannot create cases on the API). */
  showNewCase?: boolean;
};

export type { QuickActionsProps };
