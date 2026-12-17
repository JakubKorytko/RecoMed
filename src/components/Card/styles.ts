import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import type { CardVariantStyleArgs } from '@components/Card/types';

const getVariantStyle = ({ colors, variant }: CardVariantStyleArgs) => {
  switch (variant) {
    case 'elevated':
      return { ...Sizes.shadows.md, borderWidth: 0 };
    case 'flat':
      return {
        backgroundColor: 'transparent',
        borderWidth: 0,
        borderRadius: 0,
        paddingHorizontal: 0,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.default,
      };
    case 'outlined':
      return {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.border.light,
      };
    default:
      return { borderWidth: 1, borderColor: colors.border.default };
  }
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Sizes.borderRadius.xl,
    padding: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
});

export default styles;
export { getVariantStyle };
