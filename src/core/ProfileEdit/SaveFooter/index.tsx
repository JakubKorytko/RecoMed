import React from 'react';
import { View } from 'react-native';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import styles from './styles';

function SaveFooter() {
  const { colors } = useTheme();
  const { labels, ui, actions, insetsBottom } = useProfileEdit();

  return (
    <View
      style={[
        styles.footer,
        {
          paddingBottom: insetsBottom + Sizes.spacing.md,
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
      />
    </View>
  );
}

export default SaveFooter;
