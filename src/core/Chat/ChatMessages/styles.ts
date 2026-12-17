import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  messagesList: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    padding: Sizes.spacing.md,
    flexGrow: 1,
  },
  emptyListFill: {
    flex: 1,
  },
});

export default styles;
