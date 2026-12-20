import withAlpha from '@src/theme/withAlpha';
import type { ViewStyle } from 'react-native';
import type { ThemeColors } from '@src/theme/colors';
import type { DemoRole } from './session';

type RoleLookArgs = { role: DemoRole; colors: ThemeColors };

type RoleLook = { container: ViewStyle; hover: ViewStyle; textColor: string };

// The doctor button is the highlighted default; the admin one is a quiet outline.
const getRoleLook = ({ role, colors }: RoleLookArgs): RoleLook => {
  if (role === 'doctor') {
    return {
      container: {
        borderColor: colors.primary[500],
        backgroundColor: withAlpha(colors.primary[500], 'subtle'),
      },
      hover: { backgroundColor: withAlpha(colors.primary[500], 'soft') },
      textColor: colors.primary[500],
    };
  }
  return {
    container: {
      borderColor: colors.border.default,
      backgroundColor: 'transparent',
    },
    hover: {
      borderColor: colors.text.secondary,
      backgroundColor: withAlpha(colors.text.primary, 'subtle'),
    },
    textColor: colors.text.primary,
  };
};

export default getRoleLook;
