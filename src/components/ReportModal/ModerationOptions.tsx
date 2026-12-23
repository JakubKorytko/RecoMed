import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { BanDuration } from '#app/Moderation/shared.types';

type ModerationOptionsProps = {
  removeAndResolve: boolean;
  banDuration: BanDuration | '';
  onToggleRemove: () => void;
  onBanDuration: (duration: BanDuration | '') => void;
};

function ModerationOptions({
  removeAndResolve,
  banDuration,
  onToggleRemove,
  onBanDuration,
}: ModerationOptionsProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.reasonList}>
      <TouchableOpacity
        style={[
          styles.reasonButton,
          {
            borderColor: removeAndResolve
              ? colors.error
              : colors.border.default,
            backgroundColor: removeAndResolve
              ? withAlpha(colors.error, 'soft')
              : colors.background.tertiary,
          },
        ]}
        onPress={onToggleRemove}
      >
        <Text style={[styles.reasonText, { color: colors.text.primary }]}>
          {content('moderation.removeContentAfterReport')}
        </Text>
      </TouchableOpacity>
      {removeAndResolve ? (
        <View style={styles.reasonList}>
          {(['', ...values.banDuration] as const).map((duration) => (
            <TouchableOpacity
              key={`ban-duration-${duration || 'none'}`}
              style={[
                styles.reasonButton,
                {
                  borderColor:
                    banDuration === duration
                      ? colors.primary[500]
                      : colors.border.default,
                  backgroundColor:
                    banDuration === duration
                      ? withAlpha(colors.primary[500], 'soft')
                      : colors.background.tertiary,
                },
              ]}
              onPress={() => onBanDuration(duration)}
            >
              <Text style={[styles.reasonText, { color: colors.text.primary }]}>
                {content('moderation.banOrNot', duration)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}
    </View>
  );
}

export default ModerationOptions;
