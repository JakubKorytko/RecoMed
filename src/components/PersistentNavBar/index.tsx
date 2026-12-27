import { usePathname, useGlobalSearchParams } from 'expo-router';
import React from 'react';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { mergeParams, MESSAGES_TAB_PARAM_KEYS } from '@src/utils/mergeParams';
import PersistentNavBarWide from './Wide';
import PersistentNavBarCompact from './Compact';
import type { NavItem, FooterAction, RoutePath } from './types';

function normalizePathname(pathname: string) {
  const normalized = pathname.replace('/(tabs)', '');
  return normalized === '' ? '/' : normalized;
}

function PersistentNavBar() {
  const router = useAppRouter();
  const pathname = usePathname();
  const globalSearchParams = useGlobalSearchParams();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const normalizedPathname = normalizePathname(pathname);

  const items: NavItem[] = [
    {
      key: 'home',
      label: content('common.home'),
      icon: 'home-outline',
      activeIcon: 'home',
      target: '/(tabs)',
    },
    {
      key: 'community',
      label: content('common.community'),
      icon: 'people-outline',
      activeIcon: 'people',
      target: '/(tabs)/community',
    },
    {
      key: 'cases',
      label: content('common.cases'),
      icon: 'folder-outline',
      activeIcon: 'folder',
      target: '/(tabs)/cases',
    },
    {
      key: 'messages',
      label: content('common.messages'),
      icon: 'chatbubbles-outline',
      activeIcon: 'chatbubbles',
      target: '/(tabs)/messages',
    },
    {
      key: 'profile',
      label: content('common.profile'),
      icon: 'person-outline',
      activeIcon: 'person',
      target: '/(tabs)/profile',
    },
  ];

  const activeItem = items.find((item) => {
    switch (item.key) {
      case 'home':
        return normalizedPathname === '/' || normalizedPathname === '/index';
      case 'community':
        return (
          normalizedPathname === '/community' ||
          normalizedPathname.startsWith('/discussion/') ||
          normalizedPathname.startsWith('/physicians/')
        );
      case 'cases':
        return (
          normalizedPathname === '/cases' ||
          normalizedPathname.startsWith('/case/') ||
          normalizedPathname.startsWith('/case/recommendations/') ||
          normalizedPathname === '/tools/drug-lookup' ||
          normalizedPathname === '/tools/interaction-checker'
        );
      case 'messages':
        return (
          normalizedPathname === '/messages' ||
          normalizedPathname.startsWith('/messages/')
        );
      case 'profile':
        return (
          normalizedPathname === '/profile' ||
          (normalizedPathname.startsWith('/settings/') &&
            normalizedPathname !== '/settings/notifications') ||
          normalizedPathname === '/admin/moderation' ||
          normalizedPathname === '/auth/complete-profile' ||
          normalizedPathname === '/auth/recovery-code' ||
          normalizedPathname.startsWith('/support/')
        );
      default:
        return false;
    }
  });

  const actions: FooterAction[] = [
    {
      icon: 'add',
      target: '/case/new',
      accessibilityLabel: content('home.newCase'),
    },
    {
      icon: 'chatbubble-ellipses',
      target: '/messages?compose=1',
      accessibilityLabel: content('chat.messages.newMessage'),
    },
    {
      icon: 'add',
      target: '/discussion/new',
      accessibilityLabel: content('discussions.new.title'),
    },
  ];

  const activeAction = actions.find((action) => {
    if (action.target === '/case/new')
      return (
        normalizedPathname === '/cases' ||
        normalizedPathname.startsWith('/case/')
      );
    if (action.target === '/messages?compose=1')
      return (
        normalizedPathname === '/messages' ||
        normalizedPathname.startsWith('/messages/')
      );
    return (
      normalizedPathname === '/community' ||
      normalizedPathname.startsWith('/discussion/') ||
      normalizedPathname.startsWith('/physicians/')
    );
  });

  const footerAction = activeAction ?? null;

  const onItemPress = (target: RoutePath) => {
    if (normalizedPathname !== target) {
      router.replace(target);
    }
  };

  const onFooterActionPress = (target: RoutePath) => {
    if (target === '/messages?compose=1') {
      router.push(
        {
          pathname: '/(tabs)/messages',
          params: mergeParams(
            { compose: '1' },
            { keys: MESSAGES_TAB_PARAM_KEYS },
            globalSearchParams,
          ),
        },
        { keepFetchedData: true },
      );
      return;
    }
    router.push(target);
  };

  const props = {
    items,
    activeKey: activeItem?.key,
    footerAction: footerAction,
    onItemPress,
    onFooterActionPress,
  };
  return isWide ? (
    <PersistentNavBarWide {...props} />
  ) : (
    <PersistentNavBarCompact {...props} />
  );
}

export default PersistentNavBar;
