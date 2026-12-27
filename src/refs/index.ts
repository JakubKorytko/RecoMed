import { ref } from '@src/refs/helpers';
import type { RefType } from '@src/refs/types';

const refs = {
  language: ref('en', 'pl'),
  theme: ref('light', 'dark', 'system'),
  discussion: {
    category: ref(
      'drugInteraction',
      'diagnosis',
      'treatment',
      'sideEffects',
      'general',
    ),
    all: ref('all'),
    mine: ref('mine'),
  },
  case: {
    imageTypeLabel: ref(
      'xray',
      'mri',
      'ct',
      'ultrasound',
      'photo',
      'ecg',
      'pathology',
    ),
    status: ref(
      'in_review',
      'awaiting_clarification',
      'escalated',
      'approved',
      'updated',
      'closed',
      'reopened',
    ),
    workflowAction: ref(
      'created',
      'assigned',
      'state_changed',
      'escalated',
      'clarification_requested',
      'approved',
      'closed',
      'reopened',
    ),
  },
  user: {
    specialization: ref(
      'cardiology',
      'neurology',
      'oncology',
      'pediatrics',
      'radiology',
      'surgery',
      'emergency',
      'internal',
      'dermatology',
      'psychiatry',
      'orthopedics',
      'gastroenterology',
    ),
    role: ref(
      'physician',
      'specialist',
      'resident',
      'nurse',
      'admin',
      'moderator',
      'support_staff',
    ),
  },
  patient: {
    gender: ref('male', 'female', 'other'),
  },
  notification: {
    type: ref(
      'caseComment',
      'caseCommentReply',
      'discussionReply',
      'mention',
      'newMessage',
      'recommendationApproved',
      'recommendationOverridden',
      'caseReopened',
      'reviewRequested',
      'reportCreated',
      'ai.export_ready',
      'followedCase',
      'followedDiscussion',
    ),
  },
  feed: {
    itemType: ref('case', 'discussion', 'recommendation'),
  },
  chat: {
    message: {
      attachmentType: ref('image', 'document', 'caseReference'),
      status: ref('sent', 'delivered', 'read'),
    },
  },
  drug: {
    category: ref(
      'cardiovascular',
      'antibiotics',
      'painRelief',
      'diabetes',
      'mentalHealth',
      'gastrointestinal',
    ),
    severity: ref('mild', 'moderate', 'severe', 'uncertain'),
  },
  sort: {
    physician: ref('reputation', 'name', 'online'),
    case: ref('urgent', 'latest', 'mostLiked', 'mostDiscussed', 'withImages'),
    discussion: ref('latest', 'popular', 'mostReplies'),
  },
  filter: {
    conversation: ref('all', 'unread'),
  },
  sizes: ref('xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'xxxl', 'full'),
  userCredential: ref(
    'MD',
    'FACC',
    'FSCAI',
    'PhD',
    'FAAN',
    'FACP',
    'FASCO',
    'MD',
    'FACR',
    'FAAP',
  ),
  layout: ref('wide', 'compact'),
} as const satisfies RefType;

export default refs;
export type { Refs } from './types';
