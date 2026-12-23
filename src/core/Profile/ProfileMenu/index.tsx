import React from 'react';
import ProfileMenuWide from './Wide';
import ProfileMenuCompact from './Compact';
import useConfirmPress from './useConfirmPress';
import type { ProfileMenuProps } from './types';

function ProfileMenu(props: ProfileMenuProps) {
  const { isWideLayout = false } = props;
  const signOut = useConfirmPress(props.onSignOut);
  const menuProps = {
    ...props,
    onSignOut: signOut.press,
    signOutArmed: signOut.armed,
  };

  return isWideLayout ? (
    <ProfileMenuWide {...menuProps} />
  ) : (
    <ProfileMenuCompact {...menuProps} />
  );
}

export default ProfileMenu;
