import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import LanguageSelectionModal from '#app/Profile/Modals/LanguageSelectionModal';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import values from '@src/values';

function AuthPreferencesBar() {
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const { changeLanguage, content, language } = useContent();
  const [languageModalVisible, setLanguageModalVisible] = useState(false);

  const handleLanguageSelect = (nextLanguage: typeof language) => {
    changeLanguage(nextLanguage);
    setLanguageModalVisible(false);
  };

  return (
    <>
      <View style={styles.container}>
        <View
          style={[
            styles.controlCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
        >
          <View style={styles.labelRow}>
            <Ionicons
              name={isDarkMode ? 'moon-outline' : 'sunny-outline'}
              size={18}
              color={colors.text.secondary}
            />
            <Text style={[styles.controlLabel, { color: colors.text.primary }]}>
              {content('profile.menuItems.darkMode')}
            </Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            trackColor={{
              false: colors.neutral[400],
              true: colors.primary[500],
            }}
            thumbColor={isDarkMode ? colors.text.primary : colors.neutral[50]}
          />
        </View>

        <TouchableOpacity
          style={[
            styles.controlCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
          onPress={() => {
            setLanguageModalVisible(true);
          }}
          activeOpacity={0.85}
        >
          <View style={styles.labelRow}>
            <Ionicons
              name="language-outline"
              size={18}
              color={colors.text.secondary}
            />
            <View>
              <Text
                style={[styles.controlLabel, { color: colors.text.primary }]}
              >
                {content('profile.menuItems.language')}
              </Text>
              <Text
                style={[styles.controlValue, { color: colors.text.secondary }]}
              >
                {values.languages[language]}
              </Text>
            </View>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.text.tertiary}
          />
        </TouchableOpacity>
      </View>

      <LanguageSelectionModal
        visible={languageModalVisible}
        onClose={() => setLanguageModalVisible(false)}
        selectedLanguage={language}
        onSelect={handleLanguageSelect}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 440,
    marginBottom: Sizes.spacing.md,
    gap: 10,
  },
  controlCard: {
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  controlLabel: {
    ...Typography.body.md,
    marginLeft: Sizes.spacing.sm,
  },
  controlValue: {
    ...Typography.body.sm,
    marginLeft: Sizes.spacing.sm,
    marginTop: 2,
  },
});

export default AuthPreferencesBar;
