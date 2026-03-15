import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function SubmitFooter() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { labels, state, actions } = useCaseNew();

  return (
    <View
      style={[
        styles.footer,
        {
          paddingBottom: insets.bottom + Sizes.spacing.md,
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      <Button
        title={state.submitting ? labels.submittingLabel : labels.submitLabel}
        onPress={() => {
          void actions.handleSubmit();
        }}
        loading={state.submitting}
        fullWidth
        size="lg"
      />
    </View>
  );
}

export default SubmitFooter;
