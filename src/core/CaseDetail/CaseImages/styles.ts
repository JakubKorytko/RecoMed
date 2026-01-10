import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  card: {
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    marginBottom: Sizes.spacing.md,
  },
  container: {
    marginRight: Sizes.spacing.md,
    width: 140,
  },
  placeholder: {
    width: 140,
    height: 100,
    borderRadius: Sizes.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Sizes.spacing.xs,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeLabel: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeText: {
    ...Typography.label.sm,
    color: '#FFFFFF',
  },
  description: {
    ...Typography.body.sm,
  },
});

export default styles;
