import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const layoutStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
  },
  scrollContentWide: {
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
  },
  content: {
    width: '100%',
  },
  contentWide: {
    maxWidth: 760,
  },
});

export default layoutStyles;
