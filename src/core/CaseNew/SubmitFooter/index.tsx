import React from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useStickyFooterBottomPadding } from '@src/utils/useComposerBottomPadding';
import { useCaseNew } from '#app/CaseNew/Context';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';

function SubmitFooter() {
  const footerBottomPadding = useStickyFooterBottomPadding();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, state, actions } = useCaseNew();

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
