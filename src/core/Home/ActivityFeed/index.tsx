import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import CaseCard from '@components/CaseCard';
import DiscussionCard from '@components/DiscussionCard';
import EmptyState from '@components/EmptyState';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { APITypes } from '@api';
import type { ActivityFeedProps } from './types';

function ActivityFeed({
  feed,
  onCasePress,
  onDiscussionPress,
  onSeeAll,
  canCreateCase = true,
}: ActivityFeedProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const router = useRouter();

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {content('home.activityFeed')}
        </Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={[styles.seeAll, { color: colors.primary[500] }]}>
            {content('home.seeAll')}
          </Text>
        </TouchableOpacity>
      </View>

      {feed.length === 0 ? (
        <EmptyState
          icon="newspaper-outline"
          title={content('home.noActivityFound')}
          description={content('home.noActivityDescription')}
          actionLabel={
            canCreateCase ? content('home.startActivity') : undefined
          }
          onAction={canCreateCase ? () => router.push('/new-case') : undefined}
        />
      ) : (
        feed.map((item) => {
          if (item.type === 'case') {
            return (
              <CaseCard
                key={`case-${item.id}`}
                caseData={item.data as APITypes.Cases.MedicalCase}
                onPress={() =>
                  onCasePress(item.data as APITypes.Cases.MedicalCase)
                }
              />
            );
          } else if (item.type === 'discussion') {
            return (
              <DiscussionCard
                key={`discussion-${item.id}`}
                discussion={item.data as APITypes.Discussions.Discussion}
                onPress={() =>
                  onDiscussionPress(
                    item.data as APITypes.Discussions.Discussion,
                  )
                }
              />
            );
          }
          return null;
        })
      )}
    </View>
  );
}

export default ActivityFeed;
