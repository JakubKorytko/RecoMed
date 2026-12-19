import React from 'react';
import { Text, View } from 'react-native';
import Reveal from '@components/Reveal';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from '#app/DiscussionDetail/styles';
import type { RepliesSectionProps } from './types';

function RepliesSection({
  threadedReplies,
  repliesTotalCount,
  renderReply,
}: RepliesSectionProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const playEntrance = useCascadeOnce('discussion-replies');

  return (
    <View style={styles.repliesSection}>
      <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
        {content('discussions.replies', repliesTotalCount)}
      </Text>
      {threadedReplies.map((reply, index) => (
        <Reveal key={reply.id} index={index} play={playEntrance}>
          {renderReply(reply)}
        </Reveal>
      ))}
    </View>
  );
}

export default RepliesSection;
