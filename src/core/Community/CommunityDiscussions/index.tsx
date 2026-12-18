import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useAppRouter } from '@navigation';
import DiscussionCard from '@components/DiscussionCard';
import EmptyState from '@components/EmptyState';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import refs from '@src/refs';
import AnimatedListItem from '@components/AnimatedListItem';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import styles from './styles';
import { getFilteredDiscussions } from './helpers';
import getEmptyState from './getEmptyState';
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
  const { showModal } = useModal();
  const cascade = useCascadeOnce('community-discussions');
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

  const openSortMenu = () => {
    const options: DiscussionSortFilter[] = [
      refs.sort.discussion.latest,
      refs.sort.discussion.popular,
      refs.sort.discussion.mostReplies,
    ];
    showModal({
      title: content('discussions.sortTitle'),
      buttons: [
        ...options.map((option) => ({
          text: sortByLabels[option],
          primary: option === sortBy,
          onPress: () => setSortBy(option),
        })),
        { text: content('common.cancel'), style: 'cancel' as const },
      ],
    });
  };

  const emptyState = getEmptyState({
    content,
    searchQuery,
    onStartDiscussion: () => router.push('/discussion/new'),
    onClearSearch,
  });

  return (
    <View style={styles.discussionsSection}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {activeTab === 'all'
            ? content('discussions.allDiscussions')
            : categories[activeTab]}
        </Text>
        <TouchableOpacity style={styles.sortButton} onPress={openSortMenu}>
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
          (
            discussion: APITypes.Discussions.DiscussionListItem,
            index: number,
          ) => (
            <AnimatedListItem
              key={discussion.id}
              index={index}
              cascade={cascade}
            >
              <DiscussionCard
                discussion={discussion}
                onPress={() => handleDiscussionPress(discussion)}
              />
            </AnimatedListItem>
          ),
        )
      )}
    </View>
  );
}

export default CommunityDiscussions;
