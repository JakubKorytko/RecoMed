import { StyleSheet } from 'react-native';
import sharedStyles from '#app/shared/submitFooterStyles';

const styles = StyleSheet.create({
  wideBar: {
    alignItems: 'flex-start',
    paddingHorizontal: 0,
  },
  wideInner: {
    alignItems: 'flex-end',
  },
});

export default { ...sharedStyles, ...styles };
