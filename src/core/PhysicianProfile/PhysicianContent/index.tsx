import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import CaseCard from '@components/CaseCard';
import DiscussionCard from '@components/DiscussionCard';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { APITypes } from '@api';
import type { PhysicianContentProps } from './types';

function PhysicianContent({
  activeTab,
  cases,
  discussions,
  onCasePress,
  onDiscussionPress,
}: PhysicianContentProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View
      style={[styles.contentSection, isWide ? styles.contentSectionWide : null]}
    >
      {activeTab === 'cases' && (
        <>
          {cases.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="folder-open-outline"
                size={48}
                color={colors.neutral[500]}
              />
              <Text style={[styles.emptyText, { color: colors.text.tertiary }]}>
                {content('physician.noCases')}
              </Text>
            </View>
          ) : (
            cases.map((caseData: APITypes.Cases.MedicalCaseListItem) => (
              <CaseCard
                key={caseData.id}
                caseData={caseData}
                onPress={() => onCasePress(caseData.id)}
              />
            ))
          )}
        </>
      )}

      {activeTab === 'discussions' && (
        <>
          {discussions.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="chatbubbles-outline"
                size={48}
                color={colors.neutral[500]}
              />
              <Text style={[styles.emptyText, { color: colors.text.tertiary }]}>
                {content('physician.noDiscussions')}
              </Text>
            </View>
          ) : (
            discussions.map(
              (discussion: APITypes.Discussions.DiscussionListItem) => (
                <DiscussionCard
                  key={discussion.id}
                  discussion={discussion}
                  onPress={() => onDiscussionPress(discussion.id)}
                />
              ),
            )
          )}
        </>
      )}
    </View>
  );
}

export default PhysicianContent;
