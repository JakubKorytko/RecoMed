const common = {
  home: 'Home',
  community: 'Community',
  cases: 'Cases',
  messages: 'Messages',
  profile: 'Profile',
  latest: 'Latest',
  diagnosis: 'Diagnosis',
  ok: 'OK',
  cancel: 'Cancel',
  submit: 'Submit',
  submitting: 'Submitting...',
  missingInformation: 'Missing Information',
  title: 'Title',
  category: 'Category',
  tags: 'Tags',
  all: 'All',
  reply: 'Reply',
  loading: 'Loading...',
  save: 'Save',
  saving: 'Saving...',
  update: 'Update',
  takePhoto: 'Take Photo',
  chooseFromLibrary: 'Choose from Library',
  removePhoto: 'Remove Photo',
  comingSoonTitle: 'Coming Soon',
  comingSoonMessage: 'This action is not yet available.',
  reviews: (count: number) => {
    if (count === 1) return 'review';
    return 'reviews';
  },
} as const;

export default common;
