import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  urgentAccent: {
    position: 'absolute',
    left: 0,
    top: Sizes.spacing.lg,
    bottom: Sizes.spacing.lg,
    width: 3,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Sizes.spacing.md,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  authorTextContainer: {
    marginLeft: Sizes.spacing.sm,
    flex: 1,
  },
  authorName: {
    ...Typography.label.md,
  },
  specialization: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  badges: {
    flexDirection: 'row',
    gap: Sizes.spacing.xs,
  },
  title: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.sm,
  },
  description: {
    ...Typography.body.md,
    lineHeight: 20,
    marginBottom: Sizes.spacing.md,
  },
  patientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.sm,
    marginBottom: Sizes.spacing.md,
  },
  patientText: {
    ...Typography.body.sm,
    marginLeft: Sizes.spacing.xs,
  },
  // Long symptom lists give way, so age and gender stay on one line.
  symptomsText: { flexShrink: 1, marginLeft: 0 },
  separator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: Sizes.spacing.sm,
  },
  imagesPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  imagesText: {
    ...Typography.body.sm,
    marginLeft: Sizes.spacing.xs,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.md,
  },
  tag: {
    paddingRight: Sizes.spacing.sm,
  },
  tagText: {
    ...Typography.body.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Sizes.spacing.md,
    borderTopWidth: 1,
  },
  stats: {
    flexDirection: 'row',
    gap: Sizes.spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  statText: {
    ...Typography.body.sm,
  },
  statusBadge: {
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  statusText: {
    ...Typography.label.sm,
    fontFamily: fonts.semibold,
  },
});

export default styles;
