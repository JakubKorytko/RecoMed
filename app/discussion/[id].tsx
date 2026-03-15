import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import Card from '@components/Card';
import DiscussionHeader from '#app/DiscussionDetail/DiscussionHeader';
import DiscussionAuthorCard from '#app/DiscussionDetail/DiscussionAuthorCard';
import CaseTags from '#app/CaseDetail/CaseTags';
import CaseEngagementBar from '#app/CaseDetail/CaseEngagementBar';
import DiscussionParticipants from '#app/DiscussionDetail/DiscussionParticipants';
import ReplyItem from '#app/DiscussionDetail/ReplyItem';
import ReplyInput from '#app/DiscussionDetail/ReplyInput';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { APIStatus, callAPI, useAPI } from '@api';

type URLParams = {
  id: string;
};

function DiscussionDetailScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { value: discussion, status: discussionStatus } = useAPI(
    'discussions$getDiscussionById',
    {
      discussionId: id,
    },
  );
  const [newReply, setNewReply] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleReply = async () => {
    if (!newReply.trim()) return;
    await callAPI('discussions$addReply', {
      params: {
        discussionId: id,
      },
      body: {
        content: newReply,
      },
    });
    setNewReply('');
  };

  if (discussionStatus === APIStatus.success && !discussion) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title={content('discussions.notFound.title')}
          showBack
          onBack={() => router.back()}
        />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            {content('discussions.notFound.message')}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={content('discussions.title')}
        showBack
        onBack={() => router.back()}
        rightActions={[
          { icon: 'bookmark-outline', onPress: () => {} },
          { icon: 'share-outline', onPress: () => {} },
        ]}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={discussionStatus}
          loadingMessage={content('discussions.loadingDiscussion')}
        >
          {discussion ? (
            <>
              <DiscussionHeader
                category={discussion.category}
                isPinned={discussion.isPinned}
              />

              <Text style={[styles.title, { color: colors.text.primary }]}>
                {discussion.title}
              </Text>

              <DiscussionAuthorCard
                author={discussion.author}
                createdAt={discussion.createdAt}
              />

              <Card style={styles.contentCard}>
                <Text
                  style={[styles.contentText, { color: colors.text.secondary }]}
                >
                  {discussion.content}
                </Text>
              </Card>

              <CaseTags tags={discussion.tags} />

              <CaseEngagementBar
                likes={discussion.likes}
                views={discussion.views}
                commentsCount={discussion.replies.length}
                isLiked={isLiked}
                onLike={handleLike}
              />

              <DiscussionParticipants participants={discussion.participants} />

              <View style={styles.repliesSection}>
                <Text
                  style={[styles.sectionTitle, { color: colors.text.primary }]}
                >
                  {content('discussions.replies', discussion.replies.length)}
                </Text>
                {discussion.replies.map((reply) => (
                  <ReplyItem key={reply.id} reply={reply} />
                ))}
              </View>
            </>
          ) : null}
        </ApiStatusView>
      </ScrollView>

      {discussion ? (
        <ReplyInput
          value={newReply}
          onChangeText={setNewReply}
          onSend={() => {
            void handleReply();
          }}
        />
      ) : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Sizes.spacing.lg,
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...Typography.title.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.md,
  },
  title: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.lg,
  },
  contentCard: {
    marginBottom: Sizes.spacing.md,
  },
  contentText: {
    ...Typography.body.lg,
    color: Colors.text.secondary,
    lineHeight: 26,
  },
  repliesSection: {
    marginTop: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.md,
  },
});

export default DiscussionDetailScreen;
