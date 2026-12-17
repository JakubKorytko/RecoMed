import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Typography from '@src/theme/typography';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.spacing.md,
  },
  headerInfo: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  name: {
    ...Typography.title.lg,
    marginBottom: 4,
  },
  credentialsRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.xs,
  },
  credential: {
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
    borderRadius: Sizes.borderRadius.sm,
  },
  credentialText: {
    ...Typography.label.sm,
  },
  specializationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.md,
    marginBottom: Sizes.spacing.md,
  },
  specializationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Sizes.spacing.sm,
  },
  specializationText: {
    ...Typography.label.md,
    fontFamily: fonts.semibold,
  },
  experienceText: {
    ...Typography.body.sm,
    marginLeft: 'auto',
  },
  hospital: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.sm,
  },
  bio: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.md,
    lineHeight: 20,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: Sizes.spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginBottom: Sizes.spacing.md,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.title.md,
  },
  statLabel: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
  },
  actions: {
    flexDirection: 'row',
    gap: Sizes.spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    gap: Sizes.spacing.sm,
  },
  primaryAction: {
    borderWidth: 0,
  },
  actionText: {
    ...Typography.label.md,
  },
  primaryActionText: {
    color: '#FFFFFF',
  },
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    marginRight: Sizes.spacing.md,
    width: 160,
    borderWidth: 1,
  },
  compactContent: {
    flex: 1,
    marginLeft: Sizes.spacing.sm,
  },
  compactName: {
    ...Typography.label.md,
  },
  compactRole: {
    ...Typography.body.sm,
    marginTop: 2,
  },
});

export default styles;
