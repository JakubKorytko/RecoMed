const videoTutorials = {
  title: 'Video Tutorials',
  items: {
    gettingStarted: {
      title: 'Getting started',
      description: 'Tour of the app and how to set up your profile.',
    },
    postingCase: {
      title: 'Posting a case',
      description: 'Describe a case, add images and ask the community.',
    },
    reviewingCase: {
      title: 'Reviewing a case',
      description:
        'Take a case from your queue, check the AI draft and approve it.',
    },
    discussions: {
      title: 'Joining discussions',
      description: 'Reply, react and save posts you care about.',
    },
    drugTools: {
      title: 'Drug lookup and interaction checker',
      description: 'Find a drug label and check interactions between drugs.',
    },
    messagesAndProfile: {
      title: 'Messages and your profile',
      description: 'Chat with colleagues, share files and manage privacy.',
    },
  },
} as const;

export default videoTutorials;
