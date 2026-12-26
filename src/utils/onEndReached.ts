import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const DISTANCE_FROM_END = 600;

const onEndReached =
  (handler: () => void) => (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const left =
      contentSize.height - contentOffset.y - layoutMeasurement.height;
    if (left < DISTANCE_FROM_END) handler();
  };

export default onEndReached;
