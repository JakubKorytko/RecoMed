import React from 'react';
import ProfileMenuWide from './Wide';
import ProfileMenuCompact from './Compact';
import type { ProfileMenuProps } from './types';

function ProfileMenu(props: ProfileMenuProps) {
  const { isWideLayout = false } = props;
  return isWideLayout ? (
    <ProfileMenuWide {...props} />
  ) : (
    <ProfileMenuCompact {...props} />
  );
}

export default ProfileMenu;
