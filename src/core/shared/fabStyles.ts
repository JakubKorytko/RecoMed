import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';

const fabBaseStyle = {
  position: 'absolute' as const,
  bottom: Sizes.spacing.xl,
  right: Sizes.spacing.lg,
  width: 60,
  height: 60,
  borderRadius: 30,
  backgroundColor: Colors.primary[500],
  justifyContent: 'center' as const,
  alignItems: 'center' as const,
  elevation: 8,
};

// eslint-disable-next-line import/prefer-default-export
export { fabBaseStyle };
