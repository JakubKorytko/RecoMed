import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  cardWide: {
    alignSelf: 'flex-start',
    width: 'auto',
    maxWidth: 420,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.md,
    marginBottom: Sizes.spacing.md,
  },
  text: {
    flex: 1,
  },
  title: {
    ...Typography.title.md,
  },
  subtitle: {
    ...Typography.body.sm,
    marginTop: 2,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  buttonWide: {
    width: '100%',
    paddingHorizontal: Sizes.spacing.lg,
  },
  buttonText: {
    ...Typography.label.lg,
    color: '#FFFFFF',
  },
});

export default styles;
