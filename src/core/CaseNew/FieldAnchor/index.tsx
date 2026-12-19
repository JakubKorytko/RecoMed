import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useCaseNew } from '#app/CaseNew/Context';
import { useFormScroll } from '#app/CaseNew/Layout/FormScrollContext';
import type React from 'react';
import type { FieldKey } from '#app/CaseNew/Context/useNewCaseForm/validation';

const SCROLL_MARGIN = 24;

type FieldAnchorProps = {
  field: FieldKey;
  children: React.ReactNode;
};

// Scrolls its content into view when a failed submit reports this field as the first error.
function FieldAnchor({ field, children }: FieldAnchorProps) {
  const { state } = useCaseNew();
  const { scrollView, contentNode, contentTop } = useFormScroll();
  const [node, setNode] = useState<View | null>(null);
  const { submitFocus } = state;

  useEffect(() => {
    if (submitFocus?.field !== field || !node || !contentNode || !scrollView)
      return;

    node.measureLayout(
      contentNode,
      (_x, y) => {
        scrollView.scrollTo({
          y: Math.max(0, y + contentTop - SCROLL_MARGIN),
          animated: true,
        });
      },
      () => {},
    );
  }, [submitFocus, field, node, contentNode, scrollView, contentTop]);

  return <View ref={setNode}>{children}</View>;
}

export default FieldAnchor;
