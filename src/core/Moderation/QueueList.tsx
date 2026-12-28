import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

type QueueListProps = {
  isWide: boolean;
  style: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

// The keyboard-aware page skips inputs that sit in an inner scroll view, so only wide layouts get one.
function QueueList({ isWide, style, children }: QueueListProps) {
  if (!isWide) return <View style={style}>{children}</View>;

  return (
    <ScrollView style={style} showsVerticalScrollIndicator nestedScrollEnabled>
      {children}
    </ScrollView>
  );
}

export default QueueList;
