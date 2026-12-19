import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: { marginBottom: Sizes.spacing.lg },
  section: { marginBottom: Sizes.spacing.xl },
  wideLayout: {
    flexDirection: 'row',
    gap: Sizes.spacing.xl,
    alignItems: 'flex-start',
  },
  wideBody: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    marginTop: Sizes.spacing.lg,
    paddingLeft: Sizes.spacing.lg,
    paddingRight: Sizes.spacing.lg,
  },
  wideSidebar: {
    flexBasis: 380,
    flexGrow: 0,
    flexShrink: 0,
    gap: Sizes.spacing.lg,
  },
  wideMain: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'flex-start',
    gap: Sizes.spacing.xl,
  },
  wideEmergency: { marginTop: Sizes.spacing.xl },
  faqCard: { padding: 0, overflow: 'hidden' },
  noResults: {
    ...Typography.body.md,
    textAlign: 'center',
    padding: Sizes.spacing.xl,
  },
});

export default styles;
