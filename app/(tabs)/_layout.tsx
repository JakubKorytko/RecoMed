import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import { useContent } from '@src/context/ContentContext';
import type * as React from 'react';
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';

function TabLayout() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: colors.background.secondary,
            borderTopColor: colors.border.default,
          },
        ],
        tabBarActiveTintColor: colors.primary[500],
        tabBarInactiveTintColor: colors.neutral[500],
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: content('common.home'),
          tabBarIcon: tabBarIcon('home', 'home-outline'),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: content('common.community'),
          tabBarIcon: tabBarIcon('people', 'people-outline'),
        }}
      />
      <Tabs.Screen
        name="cases"
        options={{
          title: content('common.cases'),
          tabBarIcon: tabBarIcon('folder', 'folder-outline'),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: content('common.messages'),
          tabBarIcon: tabBarIcon('chatbubbles', 'chatbubbles-outline'),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: content('common.profile'),
          tabBarIcon: tabBarIcon('person', 'person-outline'),
        }}
      />
    </Tabs>
  );
}

type Ionicon = keyof typeof Ionicons.glyphMap;

type TabBarIconProps = {
  focused: boolean;
  color: string;
  name: Ionicon;
};

function TabBarIcon({ focused, color, name }: TabBarIconProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.iconContainer,
        focused && { backgroundColor: colors.primary[500] + '20' },
      ]}
    >
      <Ionicons name={name} size={22} color={color} />
    </View>
  );
}

function tabBarIcon(focusedName: Ionicon, name: Ionicon) {
  const Icon: BottomTabNavigationOptions['tabBarIcon'] = ({
    color,
    focused,
  }) => (
    <TabBarIcon
      focused={focused}
      color={color}
      name={focused ? focusedName : name}
    />
  );

  return Icon;
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.background.secondary,
    borderTopColor: Colors.border.default,
    borderTopWidth: 1,
    height: Platform.OS === 'ios' ? 88 : 74,
    paddingTop: Sizes.spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 28 : Sizes.spacing.sm,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 4,
  },
  tabBarItem: {
    paddingTop: 4,
  },
  iconContainer: {
    width: 40,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Sizes.borderRadius.md,
  },
  activeIconContainer: {
    backgroundColor: Colors.primary[500] + '20',
  },
  badge: {
    backgroundColor: Colors.error,
    fontSize: 10,
    fontWeight: '700',
    minWidth: 18,
    height: 18,
    borderRadius: 9,
  },
});

export default TabLayout;
