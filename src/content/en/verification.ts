const verification = {
  edit: 'Edit request',
  cancelRequest: 'Cancel request',
  licenseInvalid:
    'Use at least 3 letters or digits; spaces, dots, slashes and dashes are allowed.',
  pageTitle: 'Verification',
  status: {
    none: 'Not verified',
    pending: 'Pending review',
    verified: 'Verified',
    rejected: 'Rejected',
  },
  intro:
    'Send your credentials to a moderator. Once they approve the request, your account is marked as verified.',
  pendingMessage:
    'A moderator will review your request. You can still use the app in the meantime.',
  verifiedMessage: 'A moderator approved your credentials.',
  rejectedMessage: (reason: string) =>
    `Your request was rejected: ${reason}. You can correct the details and send it again.`,
  openDetails: 'Details',
  banner: {
    none: 'Send your credentials to a moderator to get verified.',
    pending: 'A moderator is reviewing your request.',
    verified: 'A moderator approved your credentials.',
    rejected: 'Your request was rejected. Open the details to send it again.',
  },
  formTitle: 'Your credentials',
  institution: 'Institution',
  institutionHint: 'Where you practice, for example a hospital or clinic.',
  credentials: 'Title and specialty',
  credentialsHint: 'For example: MD, Cardiology.',
  licenseNumber: 'License number',
  note: 'Note for the moderator (optional)',
  required: 'This field is required.',
  submit: 'Send for review',
  resubmit: 'Send again',
  submitFailed: 'Could not send the request. Please try again.',
  details: 'Submitted details',
  moderation: {
    title: 'Verification requests',
    history: 'Recent decisions',
    approved: 'approved',
    rejected: 'rejected',
    decidedBy: (name: string, date: string) => `By ${name}, ${date}`,
    empty: 'No verification requests waiting.',
    license: (value: string) => `License number: ${value}`,
    institution: (value: string) => `Institution: ${value}`,
    credentials: (value: string) => `Credentials: ${value}`,
    note: (value: string) => `Note: ${value}`,
    reason: 'Reason (required to reject)',
    reviewFailed:
      'The decision was not saved. The request may have changed, so the list was reloaded.',
    approve: 'Approve',
    reject: 'Reject',
  },
} as const;

export default verification;
