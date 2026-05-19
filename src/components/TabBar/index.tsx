import React from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import styles from './styles';
import TabItem from './TabItem';
import type { TabBarProps } from './types';

const TabBar = ({
  tabs,
  activeTab,
  onTabChange,
  wrapOnWide,
  centerOnWide,
}: TabBarProps) => {
  if (wrapOnWide) {
    return (
      <View
        style={[
          styles.wrapContainer,
          centerOnWide ? styles.wrapContainerCenter : null,
        ]}
      >
        {tabs.map((tab) => (
          <TabItem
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
