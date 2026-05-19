import { StyleSheet } from 'react-native';

/** Apply on ApiStatusView wrapper so DetailWideLayout can fill available height. */
const detailWideHostFill = StyleSheet.create({
  fill: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    width: '100%',
    overflow: 'hidden',
  },
}).fill;

export default detailWideHostFill;
