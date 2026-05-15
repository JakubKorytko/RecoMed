import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  repliesExpandRoot: {
    alignSelf: 'stretch',
    minWidth: 0,
    overflow: 'hidden',
  },
  repliesToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Sizes.spacing.xs,
    alignSelf: 'stretch',
    minWidth: 0,
    paddingVertical: Sizes.spacing.xs,
  },
  repliesToggleNested: {
    marginTop: 0,
    paddingVertical: Sizes.spacing.xs / 2,
  },
  repliesToggleLabelWrap: {
    flex: 1,
    minWidth: 0,
    marginRight: Sizes.spacing.xs,
  },
  repliesToggleText: {
    ...Typography.label.sm,
  },
  replyExpandTrack: {
    position: 'relative',
    overflow: 'hidden',
  },
  replyExpandMeasure: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    opacity: 0,
    zIndex: -1,
    overflow: 'hidden',
  },
  replyExpandClip: {
    overflow: 'hidden',
    minWidth: 0,
  },
  replyChildren: {
    gap: Sizes.spacing.sm,
    paddingTop: Sizes.spacing.xs,
    paddingBottom: 1,
  },
  replyChildrenNested: {
    gap: Sizes.spacing.xs,
    paddingTop: 0,
    paddingBottom: 0,
  },
});

export default styles;
