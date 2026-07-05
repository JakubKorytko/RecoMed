import type { APITypes } from '@api';
import type { PhysicianTab } from '#app/PhysicianProfile/types';

type PhysicianContentProps = {
  activeTab: PhysicianTab;
  cases: APITypes.Cases.MedicalCaseListItem[];
  discussions: APITypes.Discussions.DiscussionListItem[];
  onCasePress: (caseId: number) => void;
  onDiscussionPress: (discussionId: number) => void;
};

export type { PhysicianContentProps };
