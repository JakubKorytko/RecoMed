import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import { useCaseNew } from '#app/CaseNew/Context';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';

function SubmitFooter() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, state, actions } = useCaseNew();

  return (
    <View
      style={[
        styles.footer,
        isWide ? styles.footerWide : null,
        {
          paddingBottom: insets.bottom + Sizes.spacing.md,
          backgroundColor: isWide ? 'transparent' : colors.background.secondary,
          borderTopColor: isWide ? 'transparent' : colors.border.default,
        },
      ]}
    >
      <Button
        title={state.submitting ? labels.submittingLabel : labels.submitLabel}
        onPress={() => {
          void actions.handleSubmit();
        }}
        loading={state.submitting}
        fullWidth={!isWide}
        size="lg"
        style={isWide ? styles.submitButtonWide : undefined}
      />
    </View>
  );
}

export default SubmitFooter;
