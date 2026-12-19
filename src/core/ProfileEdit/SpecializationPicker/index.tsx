import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import fonts from '@src/theme/fonts';
import { useTheme } from '@src/context/ThemeContext';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { APITypes } from '@api';

function SpecializationPicker() {
  const { colors } = useTheme();
  const { labels, specializations, form, ui, actions } = useProfileEdit();

  return (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, { color: colors.text.primary }]}>
        {labels.specializationRequired.replace(/\s*\*$/, '')}
        <Text style={{ color: colors.error }}> *</Text>
      </Text>
      <TouchableOpacity
        style={[
          styles.selectButton,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
        onPress={actions.toggleSpecPicker}
      >
        <Text style={[styles.selectButtonText, { color: colors.text.primary }]}>
          {specializations[form.specialization] || labels.selectSpecialization}
        </Text>
        <Ionicons
          name={ui.showSpecPicker ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colors.neutral[400]}
        />
      </TouchableOpacity>

      {ui.showSpecPicker && (
        <View
          style={[
            styles.specPicker,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
          {Object.keys(specializations).map((specKey) => {
            const key = specKey as APITypes.User.Specialization;
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.specOption,
                  { borderBottomColor: colors.border.default },
                  form.specialization === key && {
                    backgroundColor: withAlpha(colors.primary[500], 'soft'),
                  },
                ]}
                onPress={() => {
                  actions.setSpecialization(key);
                  actions.toggleSpecPicker();
                }}
              >
                <Text
                  style={[
                    styles.specOptionText,
                    { color: colors.text.secondary },
                    form.specialization === key && {
                      color: colors.primary[500],
                      fontFamily: fonts.semibold,
                    },
                  ]}
                >
                  {specializations[key]}
                </Text>
                {form.specialization === key && (
                  <Ionicons
                    name="checkmark"
                    size={18}
                    color={colors.primary[500]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

export default SpecializationPicker;
