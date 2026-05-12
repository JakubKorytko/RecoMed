import type { APIStatusValue, APITypes } from '@api';

type PhysicianTab = 'cases' | 'discussions';

type PhysicianProfileViewProps = {
  physician: APITypes.User.User;
  physicianStatus: APIStatusValue;
  physicianStats: APITypes.User.UserStats | null;
  physicianStatsStatus: APIStatusValue;
  activeTab: PhysicianTab;
  setActiveTab: (tab: PhysicianTab) => void;
  cases: APITypes.Cases.MedicalCase[];
  discussions: APITypes.Discussions.Discussion[];
  isOwnProfile: boolean;
  isFollowing: boolean;
  isBlocked: boolean;
  isViewedUserBanned: boolean;
  canBanViewedUser: boolean;
  canBlockUser: boolean;
  specColor: string;
  onMessage: () => void;
  onBlockToggle: () => void;
  onReport: () => void;
  onBanUser: () => void;
  onFollow: () => void;
  onOpenCase: (caseId: number) => void;
  onOpenDiscussion: (discussionId: number) => void;
};

export type { PhysicianTab, PhysicianProfileViewProps };
