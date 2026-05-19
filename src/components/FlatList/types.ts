import type { Ref } from 'react';
import type { ScrollBarConfig } from '@components/ScrollView/types';
import type { FlatList as RNFlatList, FlatListProps } from 'react-native';

/** Ref type for imperative list APIs (matches the underlying RN FlatList). */
type FlatListRef<ItemT> = RNFlatList<ItemT>;

type AppFlatListProps<ItemT> = Omit<FlatListProps<ItemT>, 'ref'> &
  ScrollBarConfig & {
    ref?: Ref<FlatListRef<ItemT>>;
  };

export type { AppFlatListProps, FlatListRef };
export type { ScrollBarConfig } from '@components/ScrollView/types';
