import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  footer: {
    padding: Sizes.spacing.lg,
    borderTopWidth: 1,
  },
  wideBar: {
    alignItems: 'flex-start',
    paddingHorizontal: 0,
  },
  wideInner: {
    alignItems: 'flex-end',
  },
  submitButtonWide: {
    minWidth: 220,
  },
});

export default styles;
