import { StyleSheet } from 'react-native';
import Sizes from '@src/theme/sizes';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
  },
});

export default styles;
