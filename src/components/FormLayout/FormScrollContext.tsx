import { createContext, useContext } from 'react';
import type { View } from 'react-native';
import type { ScrollViewRef } from '@components/ScrollView/types';

type FormScrollValue = {
  scrollView: ScrollViewRef | null;
  contentNode: View | null;
  // Distance between the scroll content top and the content node.
  contentTop: number;
};

const FormScrollContext = createContext<FormScrollValue>({
  scrollView: null,
  contentNode: null,
  contentTop: 0,
});

const useFormScroll = () => useContext(FormScrollContext);

export { FormScrollContext, useFormScroll };
export type { FormScrollValue };
