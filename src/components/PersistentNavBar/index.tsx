import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import React, { useMemo } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import type { Ionicon } from '@src/types/misc';

type NavItem = {
  key: string;
  label: string;
  icon: Ionicon;
  activeIcon: Ionicon;
  target: string;
  matches: (pathname: string) => boolean;
};

type FooterAction = {
  icon: Ionicon;
  target: string;
  accessibilityLabel: string;
  matches: (pathname: string) => boolean;
};

function normalizePathname(pathname: string) {
  const normalized = pathname.replace('/(tabs)', '');
  return normalized === '' ? '/' : normalized;
}

function PersistentNavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  const normalizedPathname = normalizePathname(pathname);

  const items = useMemo<NavItem[]>(
    () => [
      {
        key: 'home',
        label: content('common.home'),
        icon: 'home-outline',
        activeIcon: 'home',
        target: '/(tabs)',
        matches: (path) => path === '/' || path === '/index',
      },
      {
        key: 'community',
        label: content('common.community'),
        icon: 'people-outline',
        activeIcon: 'people',
        target: '/(tabs)/community',
        matches: (path) =>
          path === '/community' ||
          path.startsWith('/discussion/') ||
          path.startsWith('/physicians/'),
      },
      {
        key: 'cases',
        label: content('common.cases'),
        icon: 'folder-outline',
        activeIcon: 'folder',
        target: '/(tabs)/cases',
        matches: (path) =>
          path === '/cases' ||
          path.startsWith('/case/') ||
          path.startsWith('/case/recommendations/') ||
          path === '/tools/drug-lookup' ||
          path === '/tools/interaction-checker',
      },
      {
        key: 'messages',
        label: content('common.messages'),
        icon: 'chatbubbles-outline',
        activeIcon: 'chatbubbles',
        target: '/(tabs)/messages',
        matches: (path) =>
          path === '/messages' || path.startsWith('/messages/'),
      },
      {
        key: 'profile',
        label: content('common.profile'),
        icon: 'person-outline',
        activeIcon: 'person',
        target: '/(tabs)/profile',
        matches: (path) =>
          path === '/profile' ||
          path.startsWith('/settings/') ||
          path === '/admin/moderation' ||
          path === '/auth/complete-profile' ||
          path.startsWith('/support/'),
      },
    ],
    [content],
  );

  const activeItem = items.find((item) => item.matches(normalizedPathname));
  const footerAction = useMemo<FooterAction | null>(() => {
    const actions: FooterAction[] = [
      {
        icon: 'add',
        target: '/case/new',
        accessibilityLabel: content('home.newCase'),
        matches: (path) => path === '/cases' || path.startsWith('/case/'),
      },
      {
        icon: 'chatbubble-ellipses',
        target: '/messages?compose=1',
        accessibilityLabel: content('chat.messages.newMessage'),
        matches: (path) =>
          path === '/messages' || path.startsWith('/messages/'),
      },
      {
        icon: 'add',
        target: '/discussion/new',
        accessibilityLabel: content('discussions.new.title'),
        matches: (path) =>
          path === '/community' ||
          path.startsWith('/discussion/') ||
          path.startsWith('/physicians/'),
      },
    ];

    return actions.find((action) => action.matches(normalizedPathname)) ?? null;
  }, [content, normalizedPathname]);

  return (
    <View
      style={[
        styles.container,
        isWide ? styles.containerWide : styles.containerNarrow,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <View
        style={[
          styles.navItems,
          isWide ? styles.navItemsWide : styles.navItemsNarrow,
        ]}
      >
        {items.map((item) => {
          const isActive = activeItem?.key === item.key;

          return (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.item,
                isWide ? styles.itemWide : styles.itemNarrow,
                {
                  backgroundColor: isActive
                    ? colors.primary[500] + '18'
                    : 'transparent',
                },
              ]}
              onPress={() => {
                if (normalizedPathname !== item.target) {
                  router.replace(item.target as never);
                }
              }}
              activeOpacity={0.75}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <View
                style={[
                  styles.iconContainer,
                  isActive && { backgroundColor: colors.primary[500] + '20' },
                ]}
              >
                <Ionicons
                  name={isActive ? item.activeIcon : item.icon}
                  size={22}
                  color={isActive ? colors.primary[500] : colors.neutral[500]}
                />
              </View>
              <Text
                style={[
                  styles.label,
                  {
                    color: isActive ? colors.primary[500] : colors.neutral[500],
                  },
                ]}
                numberOfLines={1}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {isWide && footerAction ? (
        <TouchableOpacity
          style={[
            styles.footerAction,
            {
              backgroundColor: colors.primary[500],
              shadowColor: colors.primary[500],
            },
          ]}
          onPress={() => {
            router.push(footerAction.target as never);
          }}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel={footerAction.accessibilityLabel}
        >
          <Ionicons name={footerAction.icon} size={28} color="#FFFFFF" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: Colors.border.default,
    backgroundColor: Colors.background.secondary,
  },
  containerWide: {
    width: 124,
    minWidth: 124,
    maxWidth: 124,
    borderRightWidth: 1,
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xs,
  },
  navItems: {
    gap: Sizes.spacing.xs,
  },
  navItemsWide: {
    flexDirection: 'column',
  },
  navItemsNarrow: {
    flexDirection: 'row',
    flex: 1,
  },
  containerNarrow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingHorizontal: Sizes.spacing.sm,
    paddingTop: Sizes.spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 14 : Sizes.spacing.sm,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Sizes.borderRadius.lg,
  },
  itemWide: {
    width: '100%',
    paddingVertical: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xs,
  },
  itemNarrow: {
    flex: 1,
    paddingVertical: Sizes.spacing.xs,
  },
  iconContainer: {
    width: 40,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Sizes.borderRadius.md,
  },
  label: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  footerAction: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 'auto',
    marginBottom: Sizes.spacing.md,
    elevation: 8,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
  },
});

export default PersistentNavBar;
