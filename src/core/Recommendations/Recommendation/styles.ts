import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    marginBottom: Sizes.spacing.sm,
  },
  body: {
    ...Typography.body.lg,
    marginBottom: Sizes.spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.sm,
  },
  badge: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.full,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 2,
  },
  badgeText: {
    ...Typography.label.sm,
  },
  meta: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
  sectionLabel: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  evidenceLoading: {
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
    alignItems: 'center',
  },
  evidenceSection: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.md,
    marginTop: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  evidenceSectionTitle: {
    ...Typography.title.sm,
    marginBottom: Sizes.spacing.xs,
  },
  evidenceSectionSubtitle: {
    ...Typography.body.sm,
    marginBottom: Sizes.spacing.md,
  },
  evidenceList: {
    gap: Sizes.spacing.sm,
    marginBottom: Sizes.spacing.md,
  },
  evidenceCard: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.sm,
    padding: Sizes.spacing.sm,
  },
  evidenceMeta: {
    ...Typography.label.sm,
    marginBottom: Sizes.spacing.xs,
  },
  evidenceTitle: {
    ...Typography.body.md,
    marginBottom: Sizes.spacing.xs,
  },
  evidenceSnippet: {
    ...Typography.body.sm,
  },
  citationSection: {
    marginBottom: Sizes.spacing.md,
  },
  citationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Sizes.spacing.xs,
  },
  citationChip: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.full,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xs,
  },
  citationText: {
    ...Typography.label.sm,
  },
  provenanceBlock: {
    gap: Sizes.spacing.xs,
  },
  provenanceText: {
    ...Typography.body.sm,
  },
  finalBadge: {
    ...Typography.label.md,
    marginBottom: Sizes.spacing.xs,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    marginTop: Sizes.spacing.md,
  },
  blocked: { marginTop: Sizes.spacing.sm },
});

export default styles;
