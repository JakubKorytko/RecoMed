import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useThreadPaneContentWidth } from '@components/DetailWideLayout/ThreadPaneLayoutContext';
import layoutStyles from '#app/shared/layoutStyles';
import type { LayoutChangeEvent, StyleProp, TextStyle } from 'react-native';

type WrappingBodyTextProps = {
  children: string;
  style?: StyleProp<TextStyle>;
};

function WrappingBodyText({ children, style }: WrappingBodyTextProps) {
  const threadPaneWidth = useThreadPaneContentWidth();
  const [measuredWidth, setMeasuredWidth] = useState(0);

  const handleLayout = (event: LayoutChangeEvent) => {
    const nextWidth = Math.floor(event.nativeEvent.layout.width);
    if (nextWidth > 0 && nextWidth !== measuredWidth) {
      setMeasuredWidth(nextWidth);
    }
  };

  let boundedWidth: number | null = null;

  if (measuredWidth > 0) {
    boundedWidth = measuredWidth;
  } else if (threadPaneWidth !== null && threadPaneWidth > 0) {
    boundedWidth = threadPaneWidth;
  }

  const widthStyle =
    boundedWidth !== null
      ? { width: boundedWidth, maxWidth: boundedWidth }
      : null;

  return (
    <View style={layoutStyles.constrainedBlock} onLayout={handleLayout}>
      <Text style={[layoutStyles.bodyTextWrap, widthStyle, style]}>
        {children}
      </Text>
    </View>
  );
}

export default WrappingBodyText;
