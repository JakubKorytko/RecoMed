import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  backButton: {
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.xs,
    marginRight: Sizes.spacing.xs,
  },
  headerProfile: {
    borderRadius: Sizes.borderRadius.md,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    minWidth: 0,
    marginLeft: Sizes.spacing.sm,
  },
  headerName: {
    ...Typography.title.md,
  },
  headerStatus: {
    ...Typography.body.sm,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  headerAction: {
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.xs,
  },
});

export default styles;
