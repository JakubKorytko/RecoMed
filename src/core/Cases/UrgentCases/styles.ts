import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  urgentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.error + '15',
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
    padding: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.error + '30',
  },
  urgentBannerWide: {
    marginHorizontal: 0,
  },
  urgentIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.error + '20',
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
