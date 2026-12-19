import { useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import type ScrollView from '@components/ScrollView';

const SCROLL_MARGIN = 16;

// Scrolls to the notes while a check loads, then to the results once they arrive.
function useScrollToChecks(checking: boolean) {
  // eslint-disable-next-line no-restricted-syntax -- scrollTo exists only on the scroll view handle
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [notesY, setNotesY] = useState(0);
  const [resultsY, setResultsY] = useState(0);

  useEffect(() => {
    const y = checking ? notesY : resultsY;

    if (y > 0) {
      scrollRef.current?.scrollTo({
        y: Math.max(0, y - SCROLL_MARGIN),
        animated: true,
      });
    }
  }, [checking, notesY, resultsY]);

  const onNotesLayout = (event: LayoutChangeEvent) => {
    setNotesY(event.nativeEvent.layout.y);
  };

  const onResultsLayout = (event: LayoutChangeEvent) => {
    setResultsY(event.nativeEvent.layout.y);
  };

  return { scrollRef, onNotesLayout, onResultsLayout };
}

export default useScrollToChecks;
