import mockUsers from '@api/user/users';
import type { Discussion } from '@src/types/discussion';

// Mock Discussions
const mockDiscussions: Discussion[] = [
  {
    id: 'disc-1',
    title: 'SGLT2 inhibitors in non-diabetic heart failure - your experience?',
    content:
      "With the recent EMPEROR-Preserved and DELIVER trials, SGLT2 inhibitors are now recommended for HFpEF as well. I'd love to hear about your clinical experience with dapagliflozin or empagliflozin in non-diabetic patients. Any notable side effects or challenges with insurance coverage?",
    category: 'treatment',
    author: mockUsers[0],
    participants: [mockUsers[1], mockUsers[2], mockUsers[3]],
    replies: [
      {
        id: 'reply-1',
        author: mockUsers[1],
        content:
          "Great question! I've started about 20 non-diabetic HF patients on empagliflozin in the past 6 months. Main issues: genital infections in 2 patients (both resolved with treatment), and some initial volume depletion requiring diuretic adjustment. Overall very positive outcomes with improvement in symptoms.",
        createdAt: '2024-12-27T10:00:00Z',
        likes: 18,
        isEdited: false,
      },
      {
        id: 'reply-2',
        author: mockUsers[3],
        content:
          'Insurance has been surprisingly smooth for us - key is documenting the FDA-approved heart failure indication clearly. We created a template note that our prior auth team uses.',
        createdAt: '2024-12-27T11:30:00Z',
        likes: 24,
        isEdited: false,
      },
    ],
    tags: ['SGLT2-inhibitors', 'heart-failure', 'pharmacology'],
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
    category: 'drug_interaction',
    author: mockUsers[2],
    participants: [mockUsers[0], mockUsers[5]],
    replies: [
      {
        id: 'reply-3',
        author: mockUsers[0],
        content:
          'For rifampin specifically, I do switch to warfarin with close INR monitoring. The interaction is too significant to manage with dose adjustment. For shorter courses of interacting medications (<7 days), I sometimes bridge with LMWH.',
        createdAt: '2024-12-26T09:00:00Z',
        likes: 31,
        isEdited: true,
      },
    ],
    tags: ['anticoagulation', 'drug-interactions', 'DOACs', 'warfarin'],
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
    author: mockUsers[4],
    participants: [mockUsers[0], mockUsers[1], mockUsers[2], mockUsers[5]],
    replies: [
      {
        id: 'reply-4',
        author: mockUsers[2],
        content:
          "I'm transparent about it. I explain that I use decision support tools that help analyze complex data. Most patients are actually reassured knowing multiple sources confirm the recommendation.",
        createdAt: '2024-12-24T15:00:00Z',
        likes: 42,
        isEdited: false,
      },
      {
        id: 'reply-5',
        author: mockUsers[5],
        content:
          'In pediatrics, I find parents are very curious about this. I frame it as "additional expert consultation" which helps them understand the value without causing concern.',
        createdAt: '2024-12-24T16:30:00Z',
        likes: 38,
        isEdited: false,
      },
    ],
    tags: ['AI', 'patient-communication', 'ethics', 'disclosure'],
    isPinned: true,
    isLocked: false,
    createdAt: '2024-12-24T10:00:00Z',
    updatedAt: '2024-12-24T16:30:00Z',
    views: 1243,
    likes: 156,
  },
];

export default mockDiscussions;
