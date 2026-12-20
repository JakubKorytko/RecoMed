import { useRef, useState } from 'react';
import { View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useContent } from '@src/context/ContentContext';
import CollapsibleSection from './CollapsibleSection';
import TableOfContents from './TableOfContents';
import useSectionScroll from './useSectionScroll';
import styles from './styles';
import type React from 'react';
import type { LegalWideProps } from './types';

function LegalWide({ sections, aside, top, footer }: LegalWideProps) {
  const { content } = useContent();
  const allIds = sections.map((s) => s.id);
  const [open, setOpen] = useState<string[]>(allIds);
  // eslint-disable-next-line no-restricted-syntax -- imperative scrollTo on a ScrollView
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scroll = useSectionScroll(allIds, scrollRef);

  const toggle = (id: string) =>
    setOpen((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  const allOpen = open.length === allIds.length;
  const toggleAll = () => setOpen(allOpen ? [] : allIds);

  const select = (id: string) => {
    setOpen((cur) => (cur.includes(id) ? cur : [...cur, id]));
    scroll.scrollToSection(id);
  };

  return (
    <View style={styles.wideRow}>
      <View style={styles.tocColumn}>
        <TableOfContents
          sections={sections}
          activeId={scroll.activeId}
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
        onScroll={scroll.onScroll}
        showsVerticalScrollIndicator
        scrollBarPadding={16}
      >
        <View style={styles.mainColumn}>
          {top}
          <View style={styles.mainColumn} onLayout={scroll.onBlockLayout}>
            {sections.map((section, index) => (
              <View
                key={section.id}
                onLayout={scroll.onSectionLayout(section.id)}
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
