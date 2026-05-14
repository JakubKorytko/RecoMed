import React from 'react';
import { View, ScrollView } from 'react-native';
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
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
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
