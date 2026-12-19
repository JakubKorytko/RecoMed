import { StyleSheet } from 'react-native';
import fonts from '@src/theme/fonts';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: { flex: 1 },
  embeddedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
    borderBottomWidth: 1,
  },
  embeddedTitle: { fontSize: 18, fontFamily: fonts.bold },
  scrollView: { flex: 1 },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: Sizes.spacing.lg,
  },
  scrollContentWide: {
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
  },
  scrollContentEmbedded: { paddingTop: Sizes.spacing.md },
  searchContainer: { marginBottom: Sizes.spacing.lg },
  loadingContainer: { paddingVertical: Sizes.spacing.xl },
  section: { marginBottom: Sizes.spacing.xl },
  interactionCardWrap: { marginBottom: Sizes.spacing.xl },
});

export default styles;
