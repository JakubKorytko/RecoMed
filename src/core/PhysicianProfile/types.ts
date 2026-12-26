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
  status: APIStatusValue;
  handleMoreOptions: () => void;
  reportTarget: ReportTarget;
  setReportTarget: Dispatch<SetStateAction<ReportTarget>>;
  onBack: () => void;
};

type PhysicianProfileViewProps = {
  profile: {
    physician: APITypes.User.UserProfile;
    status: APIStatusValue;
    stats: APITypes.User.UserStats | null;
    statsStatus: APIStatusValue;
    specColor: string;
  };
  content: {
    activeTab: PhysicianTab;
    setActiveTab: (tab: PhysicianTab) => void;
    cases: APITypes.Cases.MedicalCaseListItem[];
    discussions: APITypes.Discussions.DiscussionListItem[];
    casesTotal: number;
    discussionsTotal: number;
    onEndReached: () => void;
    onOpenCase: (caseId: number) => void;
    onOpenDiscussion: (discussionId: number) => void;
  };
  relation: {
    isOwnProfile: boolean;
    isFollowing: boolean;
    isBlocked: boolean;
    isViewedUserBanned: boolean;
    canBanViewedUser: boolean;
    canBlockUser: boolean;
  };
  actions: {
    onMessage: () => void;
    onBlockToggle: () => void;
    onReport: () => void;
    onBanUser: () => void;
    onFollow: () => void;
  };
};

type UsePhysicianProfileActionsParams = {
  physician: APITypes.User.UserProfile | null;
  isBlocked: boolean;
  onToggleBlock: () => Promise<void>;
  onReport: () => void;
};

export type {
  PhysicianProfileNotFoundProps,
  PhysicianProfileScreenContentProps,
  PhysicianTab,
  PhysicianProfileViewProps,
  UsePhysicianProfileActionsParams,
};
