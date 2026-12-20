import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  list: {
    gap: 6,
    marginBottom: 6,
  },
  image: {
    width: 220,
    height: 160,
    borderRadius: 8,
  },
  file: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  fileName: {
    fontSize: 14,
    flexShrink: 1,
  },
});

export default styles;
