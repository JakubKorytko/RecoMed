import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { PhysicianTabsProps } from './types';

function PhysicianTabs({
  activeTab,
  casesCount,
  discussionsCount,
  onChange,
}: PhysicianTabsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View
      style={[
        styles.tabsContainer,
        isWide ? styles.tabsContainerWide : null,
        { backgroundColor: colors.background.secondary },
      ]}
    >
      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === 'cases' && [
            styles.activeTab,
            { backgroundColor: colors.background.tertiary },
          ],
        ]}
        onPress={() => onChange('cases')}
      >
        <Ionicons
          name="folder-outline"
          size={18}
          color={
            activeTab === 'cases' ? colors.primary[500] : colors.text.tertiary
          }
        />
        <Text
          style={[
            styles.tabText,
            { color: colors.text.tertiary },
            activeTab === 'cases' && { color: colors.primary[500] },
          ]}
        >
          {content('physician.cases')} ({casesCount})
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.tab,
          activeTab === 'discussions' && [
            styles.activeTab,
            { backgroundColor: colors.background.tertiary },
          ],
        ]}
        onPress={() => onChange('discussions')}
      >
        <Ionicons
          name="chatbubbles-outline"
          size={18}
          color={
            activeTab === 'discussions'
              ? colors.primary[500]
              : colors.text.tertiary
          }
        />
        <Text
          style={[
            styles.tabText,
            { color: colors.text.tertiary },
            activeTab === 'discussions' && { color: colors.primary[500] },
          ]}
        >
          {content('physician.discussions')} ({discussionsCount})
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default PhysicianTabs;
