import React from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { SubmitFooterProps } from './types';

function SubmitFooter({
  bottomInset,
  submitting,
  onSubmit,
}: SubmitFooterProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View
      style={[
        styles.footer,
        {
          paddingBottom: bottomInset + Sizes.spacing.md,
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      <Button
        title={
          submitting ? content('common.submitting') : content('common.submit')
        }
        onPress={onSubmit}
        loading={submitting}
        fullWidth
        size="lg"
      />
    </View>
  );
}

export default SubmitFooter;
