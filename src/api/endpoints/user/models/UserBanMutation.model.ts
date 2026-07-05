interface UserBanMutation {
  id: number;
  isBannedPermanently: boolean;
  bannedUntil: string | null;
}

export default UserBanMutation;
