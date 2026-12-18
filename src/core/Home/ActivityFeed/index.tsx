import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAppRouter } from '@navigation';
import CaseCard from '@components/CaseCard';
import DiscussionCard from '@components/DiscussionCard';
import EmptyState from '@components/EmptyState';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { ActivityFeedProps } from './types';

/** Set once the feed has played its entrance animation in this session. */
let feedEntered = false;
const ENTERING_CARDS = 5;
const ENTERING_STEP_MS = 70;

function ActivityFeed({
  feed,
  onCasePress,
  onDiscussionPress,
  onSeeAll,
  canCreateCase = true,
}: ActivityFeedProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const router = useAppRouter();
  const [playEntering] = useState(!feedEntered);

  useEffect(() => {
    feedEntered = true;
  }, []);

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
          onAction={canCreateCase ? () => router.push('/case/new') : undefined}
        />
      ) : (
        feed.map((item, index) => {
          const entering =
            playEntering && index < ENTERING_CARDS
              ? FadeInDown.delay(index * ENTERING_STEP_MS).duration(320)
              : undefined;
          if (item.type === 'case') {
            return (
              <Animated.View key={`case-${item.id}`} entering={entering}>
                <CaseCard
                  caseData={item.data}
                  onPress={() => onCasePress(item.data)}
                />
              </Animated.View>
            );
          } else if (item.type === 'discussion') {
            return (
              <Animated.View key={`discussion-${item.id}`} entering={entering}>
                <DiscussionCard
                  discussion={item.data}
                  onPress={() => onDiscussionPress(item.data)}
                />
              </Animated.View>
            );
          }
          return null;
        })
      )}
    </View>
  );
}

export default ActivityFeed;
