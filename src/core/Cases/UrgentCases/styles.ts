import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import withAlpha from '@src/theme/withAlpha';

const styles = StyleSheet.create({
  urgentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: withAlpha(Colors.error, 'soft'),
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    borderColor: withAlpha(Colors.error, 'strong'),
  },
  urgentBannerWide: {
    marginHorizontal: 0,
  },
  urgentIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: withAlpha(Colors.error, 'medium'),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Sizes.spacing.md,
  },
  urgentContent: {
    flex: 1,
  },
  urgentTitle: {
    ...Typography.label.lg,
    color: Colors.error,
    marginBottom: 2,
  },
  urgentSubtitle: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
});

export default styles;
