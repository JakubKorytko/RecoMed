import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.primary },
  embeddedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
    borderBottomWidth: 1,
  },
  embeddedTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
  },
  embeddedActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
  },
  embeddedActionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listWrapper: {
    flex: 1,
    minHeight: 0,
  },
  listContent: {
    flexGrow: 1,
  },
  pageColumn: {
    flexGrow: 0,
    flexShrink: 1,
    minHeight: 0,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    marginVertical: Sizes.spacing.lg,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border.default,
    marginLeft: 76,
  },
});

export default styles;
