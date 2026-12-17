import React, { useState, useSyncExternalStore } from 'react';
import { View } from 'react-native';
import StatusMessage from '@components/ApiStatusView/StatusMessage';
import { createGroupStore, GroupContext, NO_PROBLEM } from './store';
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

type ApiStatusGroupProps = {
  children: ReactNode;
  onRetry?: () => void;
  minViews?: number;
  style?: StyleProp<ViewStyle>;
  messageStyle?: StyleProp<ViewStyle>;
};

/** Replaces its subtree with one status card when every status view inside it is offline or failed. */
function ApiStatusGroup({
  children,
  onRetry,
  minViews = 2,
  style,
  messageStyle,
}: ApiStatusGroupProps) {
  const [store] = useState(() => createGroupStore(minViews));
  const problem = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const collapsed = problem !== NO_PROBLEM;

  return (
    <GroupContext.Provider value={store}>
      {problem !== NO_PROBLEM ? (
        <StatusMessage
          status={problem}
          onRetry={onRetry}
          containerStyle={messageStyle}
        />
      ) : null}
      <View style={[style, collapsed ? { display: 'none' } : null]}>
        {children}
      </View>
    </GroupContext.Provider>
  );
}

export default ApiStatusGroup;
