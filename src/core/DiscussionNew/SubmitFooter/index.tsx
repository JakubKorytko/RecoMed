import React from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { useStickyFooterBottomPadding } from '@src/utils/useComposerBottomPadding';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { SubmitFooterProps } from './types';

function SubmitFooter({ submitting, onSubmit }: SubmitFooterProps) {
  const footerBottomPadding = useStickyFooterBottomPadding();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { content } = useContent();

  return (
    <View
      style={[
        styles.footer,
        isWide ? styles.footerWide : null,
        {
          paddingBottom: footerBottomPadding,
          backgroundColor: isWide ? 'transparent' : colors.background.secondary,
          borderTopColor: isWide ? 'transparent' : colors.border.default,
        },
      ]}
    >
      <Button
        title={
          submitting ? content('common.submitting') : content('common.submit')
        }
        onPress={onSubmit}
        loading={submitting}
        fullWidth={!isWide}
        size="lg"
        style={isWide ? styles.submitButtonWide : undefined}
      />
    </View>
  );
}

export default SubmitFooter;
