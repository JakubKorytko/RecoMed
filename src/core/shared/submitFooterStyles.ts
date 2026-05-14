import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const submitFooterStyles = StyleSheet.create({
  footer: {
    padding: Sizes.spacing.lg,
    borderTopWidth: 1,
  },
  footerWide: {
    alignItems: 'flex-start',
    paddingHorizontal: 0,
  },
  submitButtonWide: {
    minWidth: 220,
  },
});

export default submitFooterStyles;
