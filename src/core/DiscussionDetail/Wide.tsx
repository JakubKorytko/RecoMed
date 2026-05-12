import React from 'react';
import { Text, View } from 'react-native';
import Card from '@components/Card';
import DiscussionHeader from '#app/DiscussionDetail/DiscussionHeader';
import DiscussionAuthorCard from '#app/DiscussionDetail/DiscussionAuthorCard';
import CaseTags from '#app/CaseDetail/CaseTags';
import CaseEngagementBar from '#app/CaseDetail/CaseEngagementBar';
import DiscussionParticipants from '#app/DiscussionDetail/DiscussionParticipants';
import ReplyInput from '#app/DiscussionDetail/ReplyInput';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { DiscussionDetailProps } from './types';

function DiscussionDetailWide({
  discussion,
  threadedReplies,
  likesCount,
  isLiked,
  newReply,
  replyingTo,
  setNewReply,
  renderReply,
  handleLike,
  handleReply,
  setReplyingTo,
  setReportTarget,
}: DiscussionDetailProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.wideLayout}>
      <View style={styles.leftColumn}>
        <DiscussionHeader
          category={discussion.category}
          isPinned={discussion.isPinned}
          onReport={() =>
            setReportTarget({
              targetType: 'discussion',
              targetId: discussion.id,
              targetAuthorId: discussion.author.id,
            })
          }
        />
        <Text style={[styles.title, { color: colors.text.primary }]}>
          {discussion.title}
        </Text>
        <DiscussionAuthorCard
          author={discussion.author}
          createdAt={discussion.createdAt}
        />
        <Card style={styles.contentCard}>
          <Text style={[styles.contentText, { color: colors.text.secondary }]}>
            {discussion.content}
          </Text>
        </Card>
        <CaseTags tags={discussion.tags} />
        <CaseEngagementBar
          likes={likesCount}
          views={discussion.views}
          commentsCount={discussion.replies.length}
          isLiked={isLiked}
          onLike={() => {
            void handleLike();
          }}
        />
        <DiscussionParticipants participants={discussion.participants} />
      </View>
      <View style={styles.rightColumnShell}>
        <View
          style={[
            styles.rightColumn,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
        >
          <View style={styles.repliesSection}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              {content('discussions.replies', discussion.replies.length)}
            </Text>
            {threadedReplies.map((reply) => renderReply(reply))}
          </View>
          <ReplyInput
            value={newReply}
            replyingToName={replyingTo?.name ?? null}
            onChangeText={setNewReply}
            onClearReplyingTo={() => setReplyingTo(null)}
            onSend={() => {
              void handleReply();
            }}
          />
        </View>
      </View>
    </View>
  );
}

export default DiscussionDetailWide;
