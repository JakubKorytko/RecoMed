import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxl,
  },
  contentInner: {
    width: '100%',
    paddingHorizontal: Sizes.spacing.lg,
  },
  groupMessage: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: Sizes.spacing.lg,
  },
  wideShell: {
    flex: 1,
  },
  contentInnerWide: {
    flex: 1,
    width: '100%',
    maxWidth: 1320,
    alignSelf: 'center',
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
    minHeight: 0,
  },
  layout: {
    width: '100%',
  },
  layoutWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Sizes.spacing.xxxl,
    flex: 1,
    minHeight: 0,
  },
  primaryColumn: {
    width: 400,
    flexGrow: 0,
    flexShrink: 0,
    minWidth: 0,
  },
  primaryColumnContent: {
    gap: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xl,
  },
  interactionPromoWrap: {
    marginTop: Sizes.spacing.sm,
    marginHorizontal: Sizes.spacing.lg,
    alignSelf: 'stretch',
  },
  interactionPromoCard: {
    marginBottom: 0,
    width: '100%',
    maxWidth: 520,
    padding: Sizes.spacing.lg,
  },
  secondaryColumn: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  toolPanel: {
    flex: 1,
    minHeight: 0,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: Sizes.spacing.xxxl,
  },
  feedScroll: {
    flex: 1,
    minHeight: 0,
    alignSelf: 'stretch',
  },
  feedScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
});

export default styles;
