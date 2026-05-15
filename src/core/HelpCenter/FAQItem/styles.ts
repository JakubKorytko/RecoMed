import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  item: {
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    ...Typography.title.sm,
    flex: 1,
    marginRight: Sizes.spacing.md,
  },
  answer: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
    lineHeight: 22,
  },
  answerTrack: {
    position: 'relative',
  },
  answerMeasure: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    opacity: 0,
    zIndex: -1,
  },
  answerClip: {
    overflow: 'hidden',
  },
});

export default styles;
