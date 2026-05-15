import { merge } from '@src/content/helpers';

const discussions = {
  categories: {
    all: 'All',
    drugInteraction: 'Drug Interaction',
    diagnosis: 'Diagnosis',
    treatment: 'Treatment',
    sideEffects: 'Side Effects',
    general: 'General',
  },
  title: 'Discussion',
  notFound: {
    title: 'Discussion Not Found',
    message: 'Discussion not found',
  },
  pinned: 'Pinned',
  started: 'Started',
  participating: (count: number) => `Participating (${count})`,
  replies: (count: number) => `Replies (${count})`,
  addReply: 'Add a reply...',
  replyingTo: ({ name }: { name: string }) => `Replying to ${name}`,
  replyTo: ({ name }: { name: string }) => `Reply to ${name}...`,
  reply: 'Reply',
  hideReplies: 'Hide replies',
  showRepliesWithCount: (count: number) => `Show replies (${count})`,
  report: 'Report',
  edited: 'edited',
  edit: 'Edit',
  delete: 'Delete',
  history: 'History',
  viewHistory: 'View history',
  confirmDelete:
    'Are you sure you want to delete this reply? This action cannot be undone.',
  errorDeleting: 'Could not delete reply. Please try again.',
  deleteDiscussionConfirmMessage:
    'Are you sure you want to delete this discussion?',
  deleteDiscussionFailedMessage: 'Could not delete discussion',
  allDiscussions: 'All Discussions',
  sortBy: {
    latest: 'Latest',
    popular: 'Popular',
    mostReplies: 'Most Replies',
  },
  noDiscussionsFound: 'No discussions found',
  noDiscussionsDescription:
    'Be the first to start a discussion in this category',
  startDiscussion: 'Start Discussion',
  new: {
    title: 'New Discussion',
    editScreenTitle: 'Edit Discussion',
    selectCategory: 'Select a category',
    addTag: 'Add Tag',
    maxTags: 'Maximum five tags',
    enterTitle: 'Please enter a discussion title.',
    enterContent: 'Please enter the discussion content.',
    selectCategoryRequired: 'Please select a category.',
    discussionStarted: 'Discussion Started',
    discussionPosted: 'Your discussion has been posted successfully.',
    discussionFailedTitle: 'Discussion Failed',
    discussionFailedMessage:
      'Could not post discussion. Please check your connection and try again.',
    titleLabel: 'Title',
    titleHint: 'Write a clear, specific question or topic',
    titlePlaceholder:
      'e.g., Best practices for managing drug interactions in elderly patients',
    discussionContent: 'Discussion Content',
    contentHint:
      'Provide context, share your experience, or ask specific questions',
    contentPlaceholder: merge(
      'Share your thoughts, experiences, or questions.',
      'Be specific to encourage meaningful responses from the community...',
    ),
    tipsTitle: 'Tips for Great Discussions',
    tips: {
      beSpecific: 'Be specific and provide context',
      referenceStudies: 'Reference relevant studies or guidelines',
      askQuestions: 'Ask open-ended questions to encourage discussion',
      shareExperience: 'Include your own experience or perspective',
    },
    selectedTags: 'Selected:',
    communityGuidelines: 'Community Guidelines',
    guidelinesText: merge(
      'By posting, you agree to maintain professional discourse,',
      'respect patient privacy, and provide evidence-based information when possible.',
    ),
    tagSuggestions: {
      clinicalPractice: 'clinical-practice',
      evidenceBased: 'evidence-based',
      caseStudy: 'case-study',
      guidelines: 'guidelines',
      pharmacology: 'pharmacology',
      patientCare: 'patient-care',
      bestPractices: 'best-practices',
      research: 'research',
      education: 'education',
      collaboration: 'collaboration',
      aiMedicine: 'AI-medicine',
      telemedicine: 'telemedicine',
    },
  },
} as const;

export default discussions;
