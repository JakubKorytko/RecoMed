import { StyleSheet, Dimensions } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    cursor: 'auto',
  },
  close: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  download: {
    position: 'absolute',
    top: 50,
    right: 76,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.6,
  },
  info: {
    position: 'absolute',
    bottom: 80,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  type: {
    ...Typography.title.sm,
    color: '#FFFFFF',
    marginBottom: Sizes.spacing.xs,
  },
  description: {
    ...Typography.body.md,
    color: 'rgba(255,255,255,0.8)',
  },
});

export default styles;
