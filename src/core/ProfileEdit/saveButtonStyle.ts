import withAlpha from '@src/theme/withAlpha';
import type { ThemeColors } from '@src/theme/colors';

const getSaveButtonStyle = (colors: ThemeColors) => ({
  style: {
    borderColor: colors.primary[500],
    backgroundColor: withAlpha(colors.primary[500], 'subtle'),
  },
  textStyle: { color: colors.primary[500] },
});

export default getSaveButtonStyle;
