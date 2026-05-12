import { StyleSheet } from 'react-native';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  wideShell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 0,
    gap: Sizes.spacing.xxxl,
    paddingHorizontal: Sizes.spacing.xxxl,
    paddingTop: Sizes.spacing.xl,
  },
  wideSidebar: {
    width: 420,
    flexShrink: 0,
    minHeight: 0,
  },
  wideSidebarScroll: {
    flex: 1,
    minHeight: 0,
  },
  wideSidebarScrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainerWide: {
    paddingBottom: Sizes.spacing.sm,
  },
  wideChatPane: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    paddingBottom: Sizes.spacing.lg,
  },
  wideChatCard: {
    flex: 1,
    borderRadius: Sizes.borderRadius.lg,
    overflow: 'hidden',
    minHeight: 0,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  fab: {
    position: 'absolute',
    bottom: Sizes.spacing.xl,
    right: Sizes.spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
  },
});

export default styles;
