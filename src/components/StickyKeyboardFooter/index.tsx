import React from 'react';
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
      enabled={enabled}
      style={style}
      {...viewProps}
    >
      {children}
    </KeyboardStickyView>
  );
}

export default StickyKeyboardFooter;
