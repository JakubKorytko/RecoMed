import { KeyboardAwareScrollView as RNKeyboardAwareScrollView } from 'react-native-keyboard-controller';
import ScrollView from '@components/ScrollView';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import type React from 'react';
import type { KeyboardAwareScrollViewProps } from './types';

function KeyboardAwareScrollView({
  ref,
  scrollBarPadding,
  bottomOffset,
  scrollBarTrackInset,
  scrollBarFillParent,
  ...scrollProps
}: KeyboardAwareScrollViewProps) {
  const { isWide } = useResponsiveLayout();

  if (isWide) {
    return (
      <ScrollView
        ref={ref}
        {...scrollProps}
        scrollBarPadding={scrollBarPadding}
        scrollBarTrackInset={scrollBarTrackInset}
        scrollBarFillParent={scrollBarFillParent}
        showsVerticalScrollIndicator
      />
    );
  }

  return (
    <RNKeyboardAwareScrollView
      ref={
        ref as React.Ref<React.ComponentRef<typeof RNKeyboardAwareScrollView>>
      }
      showsVerticalScrollIndicator={false}
      bottomOffset={bottomOffset}
      keyboardShouldPersistTaps="handled"
      {...scrollProps}
    />
  );
}

export default KeyboardAwareScrollView;
