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
    paddingBottom: Sizes.spacing.xxxl,
  },
  wideShell: {
    flex: 1,
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.xl,
    paddingTop: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xl,
  },
  wideSidebar: {
    width: 340,
    padding: Sizes.spacing.lg,
    paddingTop: 0,
    gap: Sizes.spacing.md,
  },
  wideScrollView: {
    flex: 1,
  },
  wideScrollContent: {
    flexGrow: 1,
  },
  wideListPanel: {
    flex: 1,
  },
});

export default styles;
