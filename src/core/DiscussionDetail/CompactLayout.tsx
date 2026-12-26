import React from 'react';
import { Text } from 'react-native';
import EditedMark from '@components/EditedMark';
import Card from '@components/Card';
import DiscussionHeader from '#app/DiscussionDetail/DiscussionHeader';
import DiscussionAuthorCard from '#app/DiscussionDetail/DiscussionAuthorCard';
import CaseTags from '#app/CaseDetail/CaseTags';
import CaseEngagementBar from '#app/CaseDetail/CaseEngagementBar';
import DiscussionParticipants from '#app/DiscussionDetail/DiscussionParticipants';
import RepliesSection from '#app/DiscussionDetail/RepliesSection';
import { useTheme } from '@src/context/ThemeContext';
import { useDataBank } from '@src/context/DataBankContext';
import { canAccessModerationPanel } from '@src/utils/moderationAccess';
import styles from './styles';
import type { DiscussionDetailProps } from './types';

function DiscussionDetailCompactLayout({
  discussion,
  threadedReplies,
  likesCount,
  isLiked,
  renderReply,
  handleLike,
}: DiscussionDetailProps) {
  const { colors } = useTheme();
  const { currentUser } = useDataBank();
  const canShowHistory =
    discussion.author.id === currentUser?.id ||
    canAccessModerationPanel(currentUser?.role);

  return (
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
        <Text style={[styles.contentText, { color: colors.text.secondary }]}>
          {discussion.content}
        </Text>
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
      <RepliesSection
        threadedReplies={threadedReplies}
        discussionId={discussion.id}
        repliesTotalCount={discussion.replies.length}
        renderReply={renderReply}
      />
    </>
  );
}

export default DiscussionDetailCompactLayout;
