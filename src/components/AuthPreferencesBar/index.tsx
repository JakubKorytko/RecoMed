import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import Switch from '@components/Switch';
import LanguageSelectionModal from '#app/Profile/Modals/LanguageSelectionModal';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import values from '@src/values';
import styles from './styles';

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
            <Text
              style={[styles.controlLabel, { color: colors.text.primary }]}
              numberOfLines={1}
            >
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
