import users from '@api/db/users';
import discussionReplies from './discussionReplies';
import discussionParticipants from './discussionParticipants';
import discussionTags from './discussionTags';
import type { APITypes } from '@api';

const discussions: APITypes.Discussions.Discussion[] = [
  {
    id: 'disc-1',
    title: 'SGLT2 inhibitors in non-diabetic heart failure - your experience?',
    content:
      "With the recent EMPEROR-Preserved and DELIVER trials, SGLT2 inhibitors are now recommended for HFpEF as well. I'd love to hear about your clinical experience with dapagliflozin or empagliflozin in non-diabetic patients. Any notable side effects or challenges with insurance coverage?",
    category: 'treatment',
    author: users[0],
    participants: discussionParticipants['disc-1'],
    replies: discussionReplies['disc-1'],
    tags: discussionTags['disc-1'],
    isPinned: true,
    isLocked: false,
    createdAt: '2024-12-26T16:00:00Z',
    updatedAt: '2024-12-27T11:30:00Z',
    views: 892,
    likes: 76,
  },
  {
    id: 'disc-2',
    title: 'Managing drug interactions with new oral anticoagulants',
    content:
      "I'm seeing more complex patients on DOACs who also need treatment with medications that interact with P-glycoprotein. What's your approach when you need to add rifampin or strong CYP3A4 inducers? Do you switch to warfarin temporarily?",
    category: 'drugInteraction',
    author: users[2],
    participants: discussionParticipants['disc-2'],
    replies: discussionReplies['disc-2'],
    tags: discussionTags['disc-2'],
    isPinned: false,
    isLocked: false,
    createdAt: '2024-12-25T14:00:00Z',
    updatedAt: '2024-12-26T09:00:00Z',
    views: 567,
    likes: 45,
  },
  {
    id: 'disc-3',
    title: 'Best practices for AI-assisted diagnosis disclosure to patients',
    content:
      'As we integrate more AI tools into our diagnostic workflows (including RecoMed!), how are you handling disclosure to patients? Do you tell them when AI has been used in their diagnosis or treatment recommendation?',
    category: 'general',
    author: users[4],
    participants: discussionParticipants['disc-3'],
    replies: discussionReplies['disc-3'],
    tags: discussionTags['disc-3'],
    isPinned: true,
    isLocked: false,
    createdAt: '2024-12-24T10:00:00Z',
    updatedAt: '2024-12-24T16:30:00Z',
    views: 1243,
    likes: 156,
  },
];

export default discussions;
