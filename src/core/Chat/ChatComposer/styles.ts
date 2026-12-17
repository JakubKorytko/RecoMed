import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Sizes.spacing.md,
    borderTopWidth: 1,
  },
  attachButton: {
    padding: Sizes.spacing.sm,
    marginRight: Sizes.spacing.xs,
  },
  input: {
    flex: 1,
    ...Typography.body.md,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    maxHeight: 100,
    marginRight: Sizes.spacing.sm,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
