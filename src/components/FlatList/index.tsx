import React from 'react';
import { FlatList as RNFlatList } from 'react-native';
import PullToRefresh from '@components/PullToRefresh';
import ScrollView from '@components/ScrollView';
import type { AppFlatListProps } from './types';
import type { ScrollBarConfig } from '@components/ScrollView/types';
import type { ScrollViewProps } from 'react-native';

function createScrollViewWithBar(scrollBarConfig: ScrollBarConfig) {
  return function renderScrollViewWithBar(props: ScrollViewProps) {
    return <ScrollView {...props} {...scrollBarConfig} />;
  };
}

function FlatList<ItemT>({
  ref,
  scrollBarPadding,
  scrollBarTrackInset,
  renderScrollComponent,
  showsVerticalScrollIndicator = false,
  ...listProps
}: AppFlatListProps<ItemT>) {
  const list = (
    <RNFlatList
      ref={ref}
      {...listProps}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      renderScrollComponent={
        showsVerticalScrollIndicator
          ? createScrollViewWithBar({
              scrollBarPadding,
              scrollBarTrackInset,
            })
          : undefined
      }
    />
  );

  // The custom scroll component already brings its own pull to refresh.
  if (showsVerticalScrollIndicator) return list;

  return (
    <PullToRefresh refreshControl={listProps.refreshControl}>
      {list}
    </PullToRefresh>
  );
}

export default FlatList;
