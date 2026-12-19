import type { ViewStyle } from 'react-native';
import type { CheckResults } from '#app/InteractionChecker/InteractionCheckerPanel/types';

type ImportantInfoProps = {
  results: CheckResults | null;
  containerStyle?: ViewStyle;
};

export type { ImportantInfoProps };
