import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const columnStyles = StyleSheet.create({
  contentWide: {
    maxWidth: 1120,
  },
  columns: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Sizes.spacing.xl,
  },
  column: {
    flex: 1,
    minWidth: 0,
  },
});

export default columnStyles;
