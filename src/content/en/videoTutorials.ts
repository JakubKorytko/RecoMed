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
    discussions: {
      title: 'Joining discussions',
      description: 'Reply, react and follow topics you care about.',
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
