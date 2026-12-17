import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useAppRouter } from '@navigation';
import DiscussionCard from '@components/DiscussionCard';
import EmptyState from '@components/EmptyState';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import refs from '@src/refs';
import styles from './styles';
import { getFilteredDiscussions } from './helpers';
import type { EmptyStateProps } from '@components/EmptyState/types';
import type { APITypes } from '@api';
import type { DiscussionSortFilter } from '@src/types/filters';
import type { CommunityDiscussionsProps } from './types';

function CommunityDiscussions({
  discussions,
  activeTab,
  searchQuery,
  onClearSearch,
}: CommunityDiscussionsProps) {
  const { colors } = useTheme();
  const router = useAppRouter();
  const [sortBy, setSortBy] = useState<DiscussionSortFilter>('latest');
  const { content, contentGroup } = useContent();
  const categories = contentGroup('discussions.categories');
  const sortByLabels = contentGroup('discussions.sortBy');

  const handleDiscussionPress = (
    discussion: APITypes.Discussions.DiscussionListItem,
  ) => {
    router.push(`/discussion/${discussion.id}`);
  };

  const filteredDiscussions = getFilteredDiscussions({
    discussions,
    activeTab,
    searchQuery,
    sortBy,
  });

  const emptyState: EmptyStateProps = searchQuery
    ? {
        icon: 'search-outline',
        title: content('discussions.noMatchesFor', searchQuery),
        description: content('discussions.tryAdjustingSearch'),
        actionLabel: onClearSearch
          ? content('discussions.clearSearch')
          : undefined,
        onAction: onClearSearch,
      }
    : {
        icon: 'chatbubbles-outline',
        title: content('discussions.noDiscussionsFound'),
        description: content('discussions.noDiscussionsDescription'),
        actionLabel: content('discussions.startDiscussion'),
        onAction: () => router.push('/discussion/new'),
      };

  return (
    <View style={styles.discussionsSection}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {activeTab === 'all'
            ? content('discussions.allDiscussions')
            : categories[activeTab]}
        </Text>
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => {
            const options: DiscussionSortFilter[] = [
              refs.sort.discussion.latest,
              refs.sort.discussion.popular,
              refs.sort.discussion.mostReplies,
            ];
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
        <EmptyState {...emptyState} />
      ) : (
        filteredDiscussions.map(
          (discussion: APITypes.Discussions.DiscussionListItem) => (
            <DiscussionCard
              key={discussion.id}
              discussion={discussion}
              onPress={() => handleDiscussionPress(discussion)}
            />
          ),
        )
      )}
    </View>
  );
}

export default CommunityDiscussions;
