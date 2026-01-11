import users from './users';
import type { APITypes } from '@api';

const discussionReplies: Record<
  string,
  APITypes.Discussions.DiscussionReply[]
> = {
  'disc-1': [
    {
      id: 'reply-1',
      author: users[1],
      content:
        "Great question! I've started about 20 non-diabetic HF patients on empagliflozin in the past 6 months. Main issues: genital infections in 2 patients (both resolved with treatment), and some initial volume depletion requiring diuretic adjustment. Overall very positive outcomes with improvement in symptoms.",
      createdAt: '2024-12-27T10:00:00Z',
      likes: 18,
      isEdited: false,
    },
    {
      id: 'reply-2',
      author: users[3],
      content:
        'Insurance has been surprisingly smooth for us - key is documenting the FDA-approved heart failure indication clearly. We created a template note that our prior auth team uses.',
      createdAt: '2024-12-27T11:30:00Z',
      likes: 24,
      isEdited: false,
    },
  ],
  'disc-2': [
    {
      id: 'reply-3',
      author: users[0],
      content:
        'For rifampin specifically, I do switch to warfarin with close INR monitoring. The interaction is too significant to manage with dose adjustment. For shorter courses of interacting medications (<7 days), I sometimes bridge with LMWH.',
      createdAt: '2024-12-26T09:00:00Z',
      likes: 31,
      isEdited: true,
    },
  ],
  'disc-3': [
    {
      id: 'reply-4',
      author: users[2],
      content:
        "I'm transparent about it. I explain that I use decision support tools that help analyze complex data. Most patients are actually reassured knowing multiple sources confirm the recommendation.",
      createdAt: '2024-12-24T15:00:00Z',
      likes: 42,
      isEdited: false,
    },
    {
      id: 'reply-5',
      author: users[5],
      content:
        "In pediatrics, I find parents are very curious about this. I frame it as 'additional expert consultation' which helps them understand the value without causing concern.",
      createdAt: '2024-12-24T16:30:00Z',
      likes: 38,
      isEdited: false,
    },
  ],
};

export default discussionReplies;
