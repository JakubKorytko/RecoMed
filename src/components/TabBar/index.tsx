import React, { useState } from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import styles from './styles';
import TabItem from './TabItem';
import TabListItem from './TabListItem';
import TabPill from './TabPill';
import type { LayoutChangeEvent } from 'react-native';
import type { TabBarProps, TabLayout } from './types';

const TabBar = ({ tabs, activeTab, onTabChange, listOnWide }: TabBarProps) => {
  const [layouts, setLayouts] = useState<Record<string, TabLayout>>({});
  const activeLayout = layouts[activeTab] as TabLayout | undefined;

  const handleLayout = (key: string, event: LayoutChangeEvent) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    setLayouts((prev) => ({ ...prev, [key]: { x, y, width, height } }));
  };

  const pill = activeLayout ? (
    <TabPill layout={activeLayout} list={Boolean(listOnWide)} />
  ) : null;

  if (listOnWide) {
    return (
      <View style={styles.listContainer}>
        {pill}
        {tabs.map((tab) => (
          <TabListItem
            key={tab.key}
            tab={tab}
            isActive={tab.key === activeTab}
            onPress={() => onTabChange(tab.key)}
            onLayout={(event) => handleLayout(tab.key, event)}
          />
        ))}
      </View>
    );
  }

  return (
    <ScrollView horizontal contentContainerStyle={styles.container}>
      {pill}
      {tabs.map((tab) => (
        <TabItem
          key={tab.key}
          tab={tab}
          isActive={tab.key === activeTab}
          onPress={() => onTabChange(tab.key)}
          onLayout={(event) => handleLayout(tab.key, event)}
        />
      ))}
    </ScrollView>
  );
};

export default TabBar;
