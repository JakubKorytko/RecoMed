import { useRef } from 'react';
import onEndReached from '@src/utils/onEndReached';
import type {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';

type EndReachedProps = {
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onLayout: (event: LayoutChangeEvent) => void;
  onContentSizeChange: (width: number, height: number) => void;
};

/** Also loads more when the content is too short to scroll. */
function useEndReached(handler: () => void): EndReachedProps {
  // eslint-disable-next-line no-restricted-syntax -- The two heights arrive in separate events, so the first one has to be remembered
  const size = useRef({ view: 0, content: 0 });

  const fill = () => {
    const { view, content } = size.current;
    if (view > 0 && content > 0 && content <= view) handler();
  };

  return {
    onScroll: onEndReached(handler),
    onLayout: (event) => {
      size.current.view = event.nativeEvent.layout.height;
      fill();
    },
    onContentSizeChange: (_width, height) => {
      size.current.content = height;
      fill();
    },
  };
}

export default useEndReached;
