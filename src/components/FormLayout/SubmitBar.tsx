import React from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useStickyFooterBottomPadding } from '@src/utils/useComposerBottomPadding';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './submitBarStyles';
import type { ContentFrame } from './types';

type SubmitBarProps = {
  label: string;
  loading: boolean;
  onPress: () => void;
  contentFrame: ContentFrame | null;
};

// On wide layouts the button lines up with the right edge of the form content.
function SubmitBar({ label, loading, onPress, contentFrame }: SubmitBarProps) {
  const footerBottomPadding = useStickyFooterBottomPadding();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const wideInnerStyle = contentFrame
    ? { marginLeft: contentFrame.x, width: contentFrame.width }
    : { width: '100%' as const };

  return (
    <View
      style={[
        styles.footer,
        isWide ? styles.wideBar : null,
        {
          paddingBottom: footerBottomPadding,
          backgroundColor: isWide
            ? colors.background.primary
            : colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      <View style={isWide ? [styles.wideInner, wideInnerStyle] : null}>
        <Button
          title={label}
          onPress={onPress}
          loading={loading}
          fullWidth={!isWide}
          size="lg"
          style={isWide ? styles.submitButtonWide : undefined}
        />
      </View>
    </View>
  );
}

export default SubmitBar;
