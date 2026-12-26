import React from 'react';
import { Text } from 'react-native';
import EditedMark from '@components/EditedMark';
import Card from '@components/Card';
import WrappingBodyText from '@components/WrappingBodyText';
import DetailWideLayout from '@components/DetailWideLayout';
import DiscussionHeader from '#app/DiscussionDetail/DiscussionHeader';
import DiscussionAuthorCard from '#app/DiscussionDetail/DiscussionAuthorCard';
import CaseTags from '#app/CaseDetail/CaseTags';
import CaseEngagementBar from '#app/CaseDetail/CaseEngagementBar';
import DiscussionParticipants from '#app/DiscussionDetail/DiscussionParticipants';
import RepliesSection from '#app/DiscussionDetail/RepliesSection';
import ReplyInput from '#app/DiscussionDetail/ReplyInput';
import { useTheme } from '@src/context/ThemeContext';
import { useDataBank } from '@src/context/DataBankContext';
import { canAccessModerationPanel } from '@src/utils/moderationAccess';
import styles from './styles';
import type { DiscussionDetailProps } from './types';

function DiscussionDetailWideLayout({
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
  setThreadScrollView = () => {},
  onThreadScroll,
}: DiscussionDetailProps) {
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const canShowHistory =
    discussion.author.id === currentUser?.id ||
    canAccessModerationPanel(currentUser?.role);

  return (
    <DetailWideLayout
      setThreadScrollView={setThreadScrollView}
      onThreadScroll={onThreadScroll}
      threadBorderColor={colors.border.default}
      threadBackgroundColor={colors.background.secondary}
      composerBorderColor={colors.border.default}
      composerBackgroundColor={colors.background.secondary}
      details={
        <>
          <DiscussionHeader
            category={discussion.category}
            isPinned={discussion.isPinned}
          />
          <Text style={[styles.title, { color: colors.text.primary }]}>
            {discussion.title}
          </Text>
          {discussion.isEdited ? (
            <EditedMark
              kind="discussion"
              id={discussion.id}
              canShowHistory={canShowHistory}
            />
          ) : null}
          <DiscussionAuthorCard
            author={discussion.author}
            createdAt={discussion.createdAt}
          />
          <Card style={styles.contentCard} variant="flat">
            <WrappingBodyText
              style={[styles.contentText, { color: colors.text.secondary }]}
            >
              {discussion.content}
            </WrappingBodyText>
          </Card>
          <CaseTags kind="community" tags={discussion.tags} />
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
        </>
      }
      thread={
        <RepliesSection
          threadedReplies={threadedReplies}
          discussionId={discussion.id}
          repliesTotalCount={discussion.replies.length}
          renderReply={renderReply}
        />
      }
      composer={
        <ReplyInput
          value={newReply}
          replyingToName={replyingTo?.name ?? null}
          onChangeText={setNewReply}
          onClearReplyingTo={() => setReplyingTo(null)}
          onSend={() => {
            void handleReply();
          }}
        />
      }
    />
  );
}

export default DiscussionDetailWideLayout;
