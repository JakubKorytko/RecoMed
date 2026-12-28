import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';
import CharCount from '@components/CharCount';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { ChipEntryProps } from './types';

// Text input with an add button, plus the entered chips that can be removed again.
function ChipEntry({
  placeholder,
  value,
  onChangeText,
  onAdd,
  items,
  onRemove,
  addDisabled = false,
  maxLength,
}: ChipEntryProps) {
  const { colors } = useTheme();
  const shiftX = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shiftX.get() }],
  }));

  // A blocked add gives feedback instead of doing nothing.
  const handleAdd = () => {
    if (!addDisabled) {
      onAdd();
      return;
    }
    shiftX.set(
      withSequence(
        withTiming(-5, { duration: 50 }),
        withTiming(5, { duration: 50 }),
        withTiming(-3, { duration: 50 }),
        withTiming(0, { duration: 50 }),
      ),
    );
  };

  return (
    <View>
      <View style={styles.row}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
              color: colors.text.primary,
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.neutral[500]}
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={handleAdd}
          maxLength={maxLength}
          textAlignVertical="center"
          {...(Platform.OS === 'android' ? { includeFontPadding: false } : {})}
        />
        <Animated.View style={shakeStyle}>
          <TouchableOpacity
            style={[
              styles.addButton,
              {
                backgroundColor: withAlpha(colors.primary[500], 'soft'),
                borderColor: withAlpha(colors.primary[500], 'intense'),
              },
              addDisabled && styles.addButtonDisabled,
            ]}
            onPress={handleAdd}
          >
            <Ionicons name="add" size={22} color={colors.primary[500]} />
          </TouchableOpacity>
        </Animated.View>
      </View>
      {maxLength ? <CharCount length={value.length} max={maxLength} /> : null}
      {items.length > 0 && (
        <View style={styles.items}>
          {items.map((item) => (
            <Animated.View
              key={item}
              entering={ZoomIn.duration(180)}
              exiting={FadeOut.duration(120)}
              style={styles.chipWrapper}
            >
              <TouchableOpacity
                style={[
                  styles.chip,
                  {
                    backgroundColor: withAlpha(colors.primary[500], 'soft'),
                    borderColor: colors.primary[500],
                  },
                ]}
                onPress={() => onRemove(item)}
              >
                <Text
                  style={[styles.chipText, { color: colors.primary[500] }]}
                  numberOfLines={1}
                >
                  {item}
                </Text>
                <Ionicons name="close" size={14} color={colors.primary[500]} />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      )}
    </View>
  );
}

export default ChipEntry;
