import Sizes from '@src/theme/sizes';
import type { View } from 'react-native';
import type { ScrollViewRef } from '@components/ScrollView/types';

const scrollToCard = (
  scroll: ScrollViewRef | null,
  card: View | null,
  frame: View | null,
) => {
  if (!frame) return;
  card?.measureLayout(frame, (_x, y) => {
    scroll?.scrollTo({
      y: Math.max(y - Sizes.spacing.lg, 0),
      animated: true,
    });
  });
};

export default scrollToCard;
