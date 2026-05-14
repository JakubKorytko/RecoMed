import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';
import profileHeaderSharedStyles from '#app/shared/profileHeaderStyles';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  containerWide: {
    alignItems: 'flex-start',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Sizes.spacing.lg,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.background.primary,
  },
  userName: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.sm,
  },
  ...profileHeaderSharedStyles,
  credentialBadge: {
    ...profileHeaderSharedStyles.credentialBadge,
    backgroundColor: Colors.neutral[800],
  },
  credentialText: {
    ...profileHeaderSharedStyles.credentialText,
    color: Colors.text.secondary,
  },
  experienceText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginLeft: Sizes.spacing.sm,
  },
  hospitalText: {
    ...profileHeaderSharedStyles.hospitalText,
    color: Colors.text.secondary,
  },
});

export default styles;
