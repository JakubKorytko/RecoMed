import { StyleSheet } from 'react-native';
import type { CSSProperties } from 'react';

const zone: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
};

const styles = StyleSheet.create({
  indicator: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});

export { zone };
export default styles;
