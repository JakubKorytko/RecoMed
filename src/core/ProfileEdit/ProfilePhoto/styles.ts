import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  photoSection: {
    alignItems: 'center',
    marginBottom: Sizes.spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Sizes.spacing.md,
  },
  changePhotoButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },
  changePhotoText: {
    ...Typography.label.md,
  },
});

export default styles;
