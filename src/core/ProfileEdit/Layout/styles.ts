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
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
  },
  saveActionRowWide: {
    marginTop: Sizes.spacing.xl,
  },
  saveActionWideButton: {
    alignSelf: 'flex-start',
    minWidth: 220,
  },
});

export default styles;
