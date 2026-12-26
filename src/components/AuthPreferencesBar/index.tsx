import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import LanguageSelectionModal from '#app/Profile/Modals/LanguageSelectionModal';
import ThemeSelectionModal from '#app/Profile/Modals/ThemeSelectionModal';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
import styles from './styles';

function AuthPreferencesBar() {
  const { isDarkMode, themeMode, colors } = useTheme();
  const { changeLanguage, content, language } = useContent();
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [themeModalVisible, setThemeModalVisible] = useState(false);

  const handleLanguageSelect = (nextLanguage: typeof language) => {
    changeLanguage(nextLanguage);
    setLanguageModalVisible(false);
  };

  return (
    <>
      <View style={styles.container}>
        <Interactive
          hoverStyle={{ backgroundColor: colors.background.secondary }}
          style={[
            styles.controlCard,
            {
              backgroundColor: colors.background.card,
              borderColor: colors.border.default,
            },
          ]}
          onPress={() => {
            setThemeModalVisible(true);
          }}
        >
          <View style={styles.labelRow}>
            <Ionicons
              name={isDarkMode ? 'moon-outline' : 'sunny-outline'}
              size={18}
              color={colors.text.secondary}
            />
            <View>
              <Text
                style={[styles.controlLabel, { color: colors.text.primary }]}
              >
                {content('profile.menuItems.theme')}
              </Text>
              <Text
                style={[styles.controlValue, { color: colors.text.secondary }]}
              >
                {content(`profile.themeSelection.${themeMode}`)}
              </Text>
            </View>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.text.tertiary}
          />
        </Interactive>

        <Interactive
          hoverStyle={{ backgroundColor: colors.background.secondary }}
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
        </Interactive>
      </View>

      <ThemeSelectionModal
        visible={themeModalVisible}
        onClose={() => setThemeModalVisible(false)}
      />

      <LanguageSelectionModal
        visible={languageModalVisible}
        onClose={() => setLanguageModalVisible(false)}
        selectedLanguage={language}
        onSelect={handleLanguageSelect}
      />
    </>
  );
}

export default AuthPreferencesBar;
