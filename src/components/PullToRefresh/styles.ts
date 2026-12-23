import { StyleSheet } from 'react-native';
import type { CSSProperties } from 'react';

// The browser's own pull to reload must not start inside the zone.
const zone: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
  overscrollBehaviorY: 'contain',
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
