import React from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import { useStickyFooterBottomPadding } from '@src/utils/useComposerBottomPadding';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import getSaveButtonStyle from '#app/ProfileEdit/saveButtonStyle';
import styles from './styles';

function SaveFooter() {
  const { colors } = useTheme();
  const footerBottomPadding = useStickyFooterBottomPadding();
  const { labels, ui, actions } = useProfileEdit();

  return (
    <View
      style={[
        styles.footer,
        {
          paddingBottom: footerBottomPadding,
          backgroundColor: colors.background.secondary,
          borderTopColor: colors.border.default,
        },
      ]}
    >
      <Button
        title={ui.saving ? labels.saving : labels.save}
        onPress={() => {
          void actions.handleSave();
        }}
        loading={ui.saving}
        fullWidth
        size="lg"
        variant="outline"
        {...getSaveButtonStyle(colors)}
      />
    </View>
  );
}

export default SaveFooter;
