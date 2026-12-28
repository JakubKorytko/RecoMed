import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  keyboardRoot: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Sizes.spacing.lg,
  },
  modal: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
    borderRadius: Sizes.borderRadius.xl,
    overflow: 'hidden',
    flexDirection: 'column',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Sizes.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  title: {
    ...Typography.title.lg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: Sizes.spacing.md,
    paddingHorizontal: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    gap: Sizes.spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.body.md,
    paddingVertical: Sizes.spacing.md,
    outlineWidth: 0,
    outlineStyle: 'solid',
  },
  list: {
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
    maxHeight: 400,
  },
  emptyState: {
    alignItems: 'center',
    padding: Sizes.spacing.xxl,
  },
  emptyText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
  },
  physicianItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  physicianInfo: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  physicianName: {
    ...Typography.label.lg,
  },
  physicianRole: {
    ...Typography.body.sm,
    marginTop: 2,
  },
});

export default styles;
