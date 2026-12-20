import { useRef, useState } from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useContent } from '@src/context/ContentContext';
import CollapsibleSection from './CollapsibleSection';
import TableOfContents from './TableOfContents';
import styles from './styles';
import type React from 'react';
import type {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import type { LegalWideProps } from './types';

const ACTIVE_OFFSET = 140;

function LegalWide({ sections, aside, top, footer }: LegalWideProps) {
  const { content } = useContent();
  const allIds = sections.map((s) => s.id);
  const [open, setOpen] = useState<string[]>(allIds);
  const [activeId, setActiveId] = useState(allIds[0] ?? '');
  // scroll target ref and measured offsets; not render state
  // eslint-disable-next-line no-restricted-syntax -- imperative scrollTo on a ScrollView
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  // eslint-disable-next-line no-restricted-syntax -- layout offsets read only in handlers
  const offsets = useRef<Record<string, number>>({});
  // eslint-disable-next-line no-restricted-syntax -- layout offset of the sections block
  const blockTop = useRef(0);

  const toggle = (id: string) =>
    setOpen((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  const allOpen = open.length === allIds.length;
  const toggleAll = () => setOpen(allOpen ? [] : allIds);

  const select = (id: string) => {
    setOpen((cur) => (cur.includes(id) ? cur : [...cur, id]));
    setActiveId(id);
    const y = blockTop.current + (offsets.current[id] ?? 0);
    scrollRef.current?.scrollTo({ y: Math.max(0, y - 16), animated: true });
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y + ACTIVE_OFFSET;
    let current = allIds[0] ?? '';
    for (const id of allIds) {
      if (blockTop.current + (offsets.current[id] ?? 0) <= y) current = id;
    }
    if (current !== activeId) setActiveId(current);
  };

  return (
    <View style={styles.wideRow}>
      <View style={styles.tocColumn}>
        <TableOfContents
          sections={sections}
          activeId={activeId}
          allOpen={allOpen}
          onSelect={select}
          onToggleAll={toggleAll}
          heading={content('legal.contents')}
          expandLabel={content('legal.expandAll')}
          collapseLabel={content('legal.collapseAll')}
        />
        {aside}
      </View>
      <ScrollView
        ref={scrollRef}
        style={styles.mainScroll}
        contentContainerStyle={styles.mainContent}
        onScroll={onScroll}
        showsVerticalScrollIndicator
        scrollBarPadding={16}
      >
        <View style={styles.mainColumn}>
          {top}
          <View
            style={styles.mainColumn}
            onLayout={(e: LayoutChangeEvent) => {
              blockTop.current = e.nativeEvent.layout.y;
            }}
          >
            {sections.map((section, index) => (
              <View
                key={section.id}
                onLayout={(e: LayoutChangeEvent) => {
                  offsets.current[section.id] = e.nativeEvent.layout.y;
                }}
              >
                <CollapsibleSection
                  section={section}
                  index={index}
                  isOpen={open.includes(section.id)}
                  onToggle={toggle}
                />
              </View>
            ))}
          </View>
          {footer}
        </View>
      </ScrollView>
    </View>
  );
}

export default LegalWide;
