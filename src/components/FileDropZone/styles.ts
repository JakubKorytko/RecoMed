import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  zone: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minHeight: 0,
    position: 'relative',
  },
  inlineZone: { position: 'relative' },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    zIndex: 10,
  },
  overlayText: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default styles;
