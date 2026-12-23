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
  onSeeAllCases,
  onSeeAllDiscussions,
  canCreateCase = true,
}: ActivityFeedProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const router = useAppRouter();
  const [playEntering] = useState(!feedEntered);

  useEffect(() => {
    feedEntered = true;
  }, []);

  const enteringFor = (index: number) =>
    playEntering && index < ENTERING_CARDS
      ? FadeInDown.delay(index * ENTERING_STEP_MS).duration(320)
      : undefined;

  const cases = feed.filter((item) => item.type === 'case');
  const discussions = feed.filter((item) => item.type === 'discussion');

  const header = (title: string, onPress: () => void) => (
    <View style={styles.header}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {title}
      </Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={[styles.seeAll, { color: colors.primary[500] }]}>
          {content('home.seeAll')}
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (feed.length === 0) {
    return (
      <View style={styles.section}>
        <EmptyState
          icon="newspaper-outline"
          title={content('home.noActivityFound')}
          description={content('home.noActivityDescription')}
          actionLabel={
            canCreateCase ? content('home.startActivity') : undefined
          }
          onAction={canCreateCase ? () => router.push('/case/new') : undefined}
        />
      </View>
    );
  }

  return (
    <View style={styles.section}>
      {cases.length > 0 && header(content('home.cases'), onSeeAllCases)}
      {cases.map((item, index) => (
        <Animated.View key={`case-${item.id}`} entering={enteringFor(index)}>
          <CaseCard
            caseData={item.data}
            onPress={() => onCasePress(item.data)}
          />
        </Animated.View>
      ))}
      {discussions.length > 0 &&
        header(content('home.discussions'), onSeeAllDiscussions)}
      {discussions.map((item, index) => (
        <Animated.View
          key={`discussion-${item.id}`}
          entering={enteringFor(cases.length + index)}
        >
          <DiscussionCard
            discussion={item.data}
            onPress={() => onDiscussionPress(item.data)}
          />
        </Animated.View>
      ))}
    </View>
  );
}

export default ActivityFeed;
