import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // The panel slides in from beyond the edge, which would otherwise widen the page on web.
  root: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  panel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    borderLeftWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 20,
    shadowOffset: { width: -8, height: 0 },
    elevation: 16,
  },
});

export default styles;
