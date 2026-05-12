import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  authenticatedShell: {
    flex: 1,
  },
  authenticatedShellWide: {
    flexDirection: 'row',
  },
  authenticatedShellNarrow: {
    flexDirection: 'column',
  },
  authenticatedContent: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
  },
});

export default styles;
