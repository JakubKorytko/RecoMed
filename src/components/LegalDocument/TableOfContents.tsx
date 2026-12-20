import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { LegalSectionData } from './types';

interface TableOfContentsProps {
  sections: LegalSectionData[];
  activeId: string;
  allOpen: boolean;
  onSelect: (id: string) => void;
  onToggleAll: () => void;
  heading: string;
  expandLabel: string;
  collapseLabel: string;
}

function TableOfContents({
  sections,
  activeId,
  allOpen,
  onSelect,
  onToggleAll,
  heading,
  expandLabel,
  collapseLabel,
}: TableOfContentsProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.toc,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <View style={styles.tocHeader}>
        <Text style={[styles.tocTitle, { color: colors.text.secondary }]}>
          {heading}
        </Text>
        <Interactive onPress={onToggleAll} pressedScale={1}>
          <Text style={[styles.tocToggle, { color: colors.primary[500] }]}>
            {allOpen ? collapseLabel : expandLabel}
          </Text>
        </Interactive>
      </View>
      {sections.map((section, index) => {
        const active = section.id === activeId;
        return (
          <Interactive
            key={section.id}
            onPress={() => onSelect(section.id)}
            pressedScale={1}
            hoverStyle={{
              backgroundColor: withAlpha(colors.primary[500], 'subtle'),
            }}
            style={[
              styles.tocItem,
              active && {
                backgroundColor: withAlpha(colors.primary[500], 'soft'),
              },
            ]}
          >
            <View
              style={[
                styles.tocBadge,
                {
                  backgroundColor: active
                    ? colors.primary[500]
                    : colors.neutral[600],
                },
              ]}
            >
              <Text style={styles.tocBadgeText}>{index + 1}</Text>
            </View>
            <Text
              style={[
                styles.tocLabel,
                { color: active ? colors.text.primary : colors.text.secondary },
              ]}
            >
              {section.title}
            </Text>
          </Interactive>
        );
      })}
    </View>
  );
}

export default TableOfContents;
