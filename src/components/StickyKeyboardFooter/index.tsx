import React, { useState } from 'react';
import { Platform, View } from 'react-native';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import useKeyboardStickyOffset from '@src/utils/useKeyboardStickyOffset';
import type { ViewProps } from 'react-native';

type StickyKeyboardFooterProps = ViewProps & {
  aboveTabBar?: boolean;
  enabled?: boolean;
};

function StickyKeyboardFooter({
  children,
  aboveTabBar,
  enabled = true,
  style,
  ...viewProps
}: StickyKeyboardFooterProps) {
  const offset = useKeyboardStickyOffset({ aboveTabBar });
  const [focused, setFocused] = useState(false);

  if (Platform.OS === 'web') {
    return (
      <View style={style} {...viewProps}>
        {children}
      </View>
    );
  }

  return (
    <KeyboardStickyView
      offset={offset}
      enabled={enabled && focused}
      style={style}
      {...viewProps}
    >
      {/* Riding up for an input elsewhere on the screen would cover it. */}
      <View onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        {children}
      </View>
    </KeyboardStickyView>
  );
}

export default StickyKeyboardFooter;
