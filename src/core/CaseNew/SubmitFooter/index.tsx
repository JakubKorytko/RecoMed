import React from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useStickyFooterBottomPadding } from '@src/utils/useComposerBottomPadding';
import { useCaseNew } from '#app/CaseNew/Context';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';

type ContentFrame = { x: number; width: number };

// On wide layouts the button lines up with the right edge of the form content.
function SubmitFooter({ contentFrame }: { contentFrame: ContentFrame | null }) {
  const footerBottomPadding = useStickyFooterBottomPadding();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, state, actions } = useCaseNew();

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
      <View
        style={
          isWide
            ? [
                styles.wideInner,
                contentFrame
                  ? { marginLeft: contentFrame.x, width: contentFrame.width }
                  : { width: '100%' },
              ]
            : null
        }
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
    </View>
  );
}

export default SubmitFooter;
