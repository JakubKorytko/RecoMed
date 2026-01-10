import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import CaseCard from '@components/CaseCard';
import DiscussionCard from '@components/DiscussionCard';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { MedicalCase } from '@src/types/case';
import type { Discussion } from '@src/types/discussion';
import type { ActivityFeedProps } from './types';

function ActivityFeed({
  feed,
  onCasePress,
  onDiscussionPress,
}: ActivityFeedProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {content('home.activityFeed')}
        </Text>
        <TouchableOpacity>
          <Text style={[styles.seeAll, { color: colors.primary[500] }]}>
            {content('home.seeAll')}
          </Text>
        </TouchableOpacity>
      </View>

      {feed.map((item) => {
        if (item.type === 'case') {
          return (
            <CaseCard
              key={item.id}
              caseData={item.data as MedicalCase}
              onPress={() => onCasePress(item.data as MedicalCase)}
            />
          );
        } else if (item.type === 'discussion') {
          return (
            <DiscussionCard
              key={item.id}
              discussion={item.data as Discussion}
              onPress={() => onDiscussionPress(item.data as Discussion)}
            />
          );
        }
        return null;
      })}
    </View>
  );
}

export default ActivityFeed;
