import React from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import styles from './styles';
import TabItem from './TabItem';
import TabListItem from './TabListItem';
import type { TabBarProps } from './types';

const TabBar = ({ tabs, activeTab, onTabChange, listOnWide }: TabBarProps) => {
  if (listOnWide) {
    return (
      <View style={styles.listContainer}>
        {tabs.map((tab) => (
          <TabListItem
            key={tab.key}
            tab={tab}
            isActive={tab.key === activeTab}
            onPress={() => onTabChange(tab.key)}
          />
        ))}
      </View>
    );
  }

  return (
    <ScrollView horizontal contentContainerStyle={styles.container}>
      {tabs.map((tab) => (
        <TabItem
          key={tab.key}
          tab={tab}
          isActive={tab.key === activeTab}
          onPress={() => onTabChange(tab.key)}
        />
      ))}
    </ScrollView>
  );
};

export default TabBar;
