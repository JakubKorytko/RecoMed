import users from './users';
import type { APITypes } from '@api';

const caseComments: Record<string, APITypes.Cases.CaseComment[]> = {
  'case-1': [
    {
      id: 'comment-1',
      author: users[1],
      content:
        'Have you considered sacubitril/valsartan instead of the ACE inhibitor? The PARADIGM-HF trial showed significant mortality benefit in HFrEF.',
      createdAt: '2024-12-27T14:30:00Z',
      likes: 12,
      isAcceptedAnswer: false,
    },
    {
      id: 'comment-2',
      author: users[4],
      content:
        'The chest Xray clearly shows cardiomegaly with cephalization of pulmonary vessels. Agree with the diagnosis.',
      createdAt: '2024-12-27T15:00:00Z',
      likes: 8,
      isAcceptedAnswer: true,
    },
  ],
  'case-2': [
    {
      id: 'comment-3',
      author: users[0],
      content:
        'Given her young age, definitely worth getting TEE to rule out PFO with paradoxical embolism.',
      createdAt: '2024-12-26T12:00:00Z',
      likes: 15,
      isAcceptedAnswer: false,
    },
  ],
  'case-3': [
    {
      id: 'comment-4',
      author: users[2],
      content:
        'The quotidian fever pattern with salmon-colored rash is classic for systemic JIA. Would recommend ferritin and IL-18 levels.',
      createdAt: '2024-12-25T16:00:00Z',
      likes: 23,
      isAcceptedAnswer: true,
    },
  ],
};

export default caseComments;
