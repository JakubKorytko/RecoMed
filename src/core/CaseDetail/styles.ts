import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: 100,
  },
  wideStatus: {
    padding: Sizes.spacing.lg,
  },
  widePlaceholderRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
  },
  widePlaceholderMain: {
    flex: 3,
    minHeight: 420,
  },
  widePlaceholderSide: {
    flex: 2,
    minHeight: 420,
  },
  wideBody: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    width: '100%',
    overflow: 'hidden',
  },
});

export default styles;
