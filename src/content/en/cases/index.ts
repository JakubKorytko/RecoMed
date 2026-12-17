import { squash } from '@src/content/helpers';
import values from '@src/values';
import newCases from './new';

const { _ } = squash;

const cases = {
  medicalCases: 'Medical Cases',
  sharedCases: (count: number) => `${count} cases shared`,
  searchPlaceholder: 'Search cases, symptoms, tags...',
  mostLiked: 'Most Liked',
  mostDiscussed: 'Most Discussed',
  withImages: 'With Images',
  removedFromSaved: 'Removed from Saved',
  caseSaved: 'Case Saved',
  caseRemovedFromSaved: 'This case has been removed from your saved cases.',
  caseSavedMessage:
    'This case has been saved. You can access it from your profile.',
  checkOutThisMedicalCase: ({
    title,
    diagnosis,
  }: {
    title: string;
    diagnosis?: string;
  }) =>
    squash(
      `Check out this medical case on ${values.appName}: "${title}"`,
      _,
      `Diagnosis: ${diagnosis ?? 'Pending'}`,
      _,
      `Open in ${values.appName} app to view details and contribute.`,
    ),
  shareCase: 'Share Case',
  shareCaseMessage:
    'Case link copied to clipboard! Share it with your colleagues.',
  caseDetails: 'Case Details',
  proposedTreatment: 'Proposed Treatment',
  medicalImages: (count: number) => `Medical Images (${count})`,
  category: {
    drugInteraction: 'Drug Interaction',
    diagnosis: 'Diagnosis',
    treatment: 'Treatment',
    sideEffects: 'Side Effects',
    general: 'General',
  },
  status: {
    draft: 'Draft',
    in_review: 'In review',
    awaiting_clarification: 'Awaiting clarification',
    escalated: 'Escalated',
    approved: 'Approved',
    updated: 'Updated',
    closed: 'Closed',
    reopened: 'Reopened',
  },
  additionalFilters: {
    all: 'All Cases',
    myCases: 'My Cases',
    doctorQueue: 'Doctor Queue',
  },
  imageTypeLabels: {
    xray: 'X-Ray',
    mri: 'MRI',
    ct: 'CT Scan',
    ultrasound: 'Ultrasound',
    photo: 'Photo',
    ecg: 'ECG',
    pathology: 'Pathology',
  },
  patientInformation: 'Patient Information',
  age: 'Age',
  gender: 'Gender',
  years: 'years',
  presentingSymptoms: 'Presenting Symptoms',
  caseDescription: 'Case Description',
  currentMedications: 'Current Medications',
  posted: 'Posted',
  urgentLabel: 'URGENT',
  noCasesFound: 'No cases found',
  noMatchesFor: (query: string) => `Nothing matches "${query}"`,
  tryAdjustingSearch: 'Try adjusting your search terms',
  clearSearch: 'Clear search',
  noCasesInStatus: (status: string) => `No cases in "${status}"`,
  noCasesInStatusHint: 'Nothing has this status right now',
  showAllCases: 'Show all cases',
  shareCaseToGetInsights: 'Share a case to get insights from the community',
  shareNewCase: 'Share New Case',
  caseNotFound: 'Case Not Found',
  caseNotFoundMessage: 'Case not found',
  edited: 'edited',
  edit: 'Edit',
  delete: 'Delete',
  history: 'History',
  viewHistory: 'View history',
  editContent: 'Edit content',
  deleteContent: 'Delete content',
  deleteCaseTitle: 'Delete Case',
  deleteCaseConfirm:
    'Are you sure you want to delete this case? This action cannot be undone.',
  deleteSuccessTitle: 'Case deleted',
  deleteSuccessMessage: 'The case has been deleted.',
  deleteFailedTitle: 'Delete failed',
  deleteFailedMessage: 'Could not delete the case. Please try again.',
  confirmDelete:
    'Are you sure you want to delete this comment? This action cannot be undone.',
  errorUpdating: 'Could not update comment. Please try again.',
  errorDeleting: 'Could not delete comment. Please try again.',
  comments: (count: number) => `Comments (${count})`,
  commentPosted: 'Comment Posted',
  commentFailedTitle: 'Comment Failed',
  commentFailedMessage:
    'Could not post comment. Please check your connection and try again.',
  replyPosted: (name: string) => `Your reply to ${name} has been posted.`,
  commentPostedMessage: 'Your comment has been posted.',
  replyingTo: (name: string) => `Replying to ${name}`,
  replyTo: (name: string) => `Reply to ${name}...`,
  addComment: 'Add a comment...',
  hideReplies: 'Hide replies',
  showRepliesWithCount: (count: number) => `Show replies (${count})`,
  workflowHistory: 'Workflow History',
  workflowNoEvents: 'No workflow events recorded yet.',
  availableTransitions: 'Available State Transitions',
  workflowUpdateFailed: 'Workflow Update Failed',
  workflowUpdateFailedMessage:
    'The requested state transition could not be applied. Please try again.',
  workflowActions: {
    created: 'Case created',
    assigned: 'Case assigned',
    state_changed: 'State changed',
    escalated: 'Case escalated',
    clarification_requested: 'Clarification requested',
    approved: 'Case approved',
    closed: 'Case closed',
    reopened: 'Case reopened',
  },
  finalRecommendations: 'Final Recommendations',
  aiDraftRecommendations: 'AI Draft Recommendations',
  doctorDraftRecommendations: 'Doctor Draft Recommendations',
  groundedEvidenceTitle: 'Grounded by past cases/discussions',
  groundedEvidenceSubtitle:
    'Retrieved context used to generate this draft. Treat it as supporting evidence, not a final answer.',
  citationsTitle: 'Citations',
  provenanceTitle: 'Provenance',
  modelMetaTitle: 'Model metadata',
  sourceTypes: {
    case: 'Case',
    discussion: 'Discussion',
  },
  approveRecommendation: 'Approve Recommendation',
  recommendationApprovalFailed: 'Recommendation Approval Failed',
  recommendationApprovalFailedMessage:
    'This recommendation could not be approved. Check warning state or required context.',
  confidenceLabel: ({ confidence }: { confidence: number }) =>
    `Confidence: ${confidence}%`,
  approvedBy: ({ name }: { name: string }) => `Approved by ${name}`,
  draftBy: ({ name }: { name: string }) => `Draft by ${name}`,
  warningStates: {
    none: 'No warning',
    missing_context: 'Warning: Missing context',
    high_risk_drug: 'Warning: High risk drug',
    contraindicated: 'Warning: Contraindicated',
  },
  complianceTitle: 'Compliance & Sharing',
  consentToShare: ({ value }: { value: string }) =>
    `Consent to share: ${value}`,
  deidentified: ({ value }: { value: string }) => `De-identified: ${value}`,
  legalHold: ({ value }: { value: string }) => `Legal hold: ${value}`,
  yes: 'Yes',
  no: 'No',
  exportCaseReport: 'Export Case Compliance Report',
  exportSuccessTitle: 'Case Exported',
  exportSuccessMessage: ({ auditCount }: { auditCount: number }) =>
    `Export complete with ${auditCount} audit events.`,
  exportFailedTitle: 'Export Failed',
  exportFailedMessage:
    'Could not export this case report. Check your permissions and try again.',
  accepted: 'Accepted',
  reply: 'Reply',
  new: newCases,
  urgent: {
    urgentCase: (count: number) =>
      `${count} Urgent Case${count > 1 ? 's' : ''} Require Attention`,
    tapToView: 'Tap to view cases marked as urgent',
  },
  urgentOnly: 'Urgent',
} as const;

export default cases;
