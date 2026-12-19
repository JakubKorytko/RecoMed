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
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.spacing.sm,
    marginRight: Sizes.spacing.xs,
  },
  inputWrap: {
    flex: 1,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    marginRight: Sizes.spacing.sm,
  },
  input: {
    ...Typography.body.md,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    maxHeight: 100,
    outlineWidth: 0,
    outlineStyle: 'solid',
    outlineColor: 'transparent',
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
