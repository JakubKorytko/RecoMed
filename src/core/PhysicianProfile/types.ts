import type { ReportTarget } from '#app/Moderation/shared.types';
import type { Dispatch, SetStateAction } from 'react';
import type { APIStatusValue, APITypes } from '@api';

type PhysicianTab = 'cases' | 'discussions';

type PhysicianProfileNotFoundProps = {
  onBack: () => void;
};

type PhysicianProfileScreenContentProps = {
  isWide: boolean;
  viewProps: PhysicianProfileViewProps | null;
  showProfileMoreMenu: boolean;
  handleMoreOptions: () => void;
  reportTarget: ReportTarget;
  setReportTarget: Dispatch<SetStateAction<ReportTarget>>;
  onBack: () => void;
};

type PhysicianProfileViewProps = {
  physician: APITypes.User.UserProfile;
  physicianStatus: APIStatusValue;
  physicianStats: APITypes.User.UserStats | null;
  physicianStatsStatus: APIStatusValue;
  activeTab: PhysicianTab;
  setActiveTab: (tab: PhysicianTab) => void;
  cases: APITypes.Cases.MedicalCaseListItem[];
  discussions: APITypes.Discussions.DiscussionListItem[];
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

type UsePhysicianProfileActionsParams = {
  physician: APITypes.User.UserProfile | null;
  isBlocked: boolean;
  onToggleBlock: () => Promise<void>;
};

export type {
  PhysicianProfileNotFoundProps,
  PhysicianProfileScreenContentProps,
  PhysicianTab,
  PhysicianProfileViewProps,
  UsePhysicianProfileActionsParams,
};
