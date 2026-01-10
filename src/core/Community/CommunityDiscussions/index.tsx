import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import DiscussionCard from '@components/DiscussionCard';
import EmptyState from '@components/EmptyState';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import { getFilteredDiscussions } from './helpers';
import type { CommunityDiscussionsProps, SortOption } from './types';
import type { Discussion } from '@src/types/discussion';

function CommunityDiscussions({
  discussions,
  activeTab,
  searchQuery,
}: CommunityDiscussionsProps) {
  const { colors } = useTheme();
  const router = useRouter();
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const { content, contentGroup } = useContent();
  const categories = contentGroup('discussions.categories');
  const sortByLabels = contentGroup('discussions.sortBy');

  const handleDiscussionPress = (discussion: Discussion) => {
    router.push(`/discussion/${discussion.id}`);
  };

  const filteredDiscussions = getFilteredDiscussions({
    discussions,
    activeTab,
    searchQuery,
    sortBy,
  });

  return (
    <View style={styles.discussionsSection}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {activeTab === 'all'
            ? content('discussions.allDiscussions')
            : categories[activeTab]}
        </Text>
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => {
            const options: SortOption[] = ['latest', 'popular', 'mostReplies'];
            const currentIndex = options.indexOf(sortBy);
            const nextIndex = (currentIndex + 1) % options.length;
            setSortBy(options[nextIndex]);
          }}
        >
          <Ionicons
            name="funnel-outline"
            size={16}
            color={colors.primary[400]}
          />
          <Text style={[styles.sortTextActive, { color: colors.primary[400] }]}>
            {sortByLabels[sortBy]}
          </Text>
          <Ionicons name="chevron-down" size={14} color={colors.primary[400]} />
        </TouchableOpacity>
      </View>

      {filteredDiscussions.length === 0 ? (
        <EmptyState
          icon="chatbubbles-outline"
          title={content('discussions.noDiscussionsFound')}
          description={content('discussions.noDiscussionsDescription')}
          actionLabel={content('discussions.startDiscussion')}
          onAction={() => router.push('/new-discussion')}
        />
      ) : (
        filteredDiscussions.map((discussion) => (
          <DiscussionCard
            key={discussion.id}
            discussion={discussion}
            onPress={() => handleDiscussionPress(discussion)}
          />
        ))
      )}
    </View>
  );
}

export default CommunityDiscussions;
