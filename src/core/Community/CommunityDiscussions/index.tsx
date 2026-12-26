import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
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
import getEmptyState from './getEmptyState';
import type { APITypes } from '@api';
import type { DiscussionSortFilter } from '@src/types/filters';
import type { CommunityDiscussionsProps } from './types';

function CommunityDiscussions({
  discussions,
  activeTab,
  searchQuery,
  sortBy,
  onSortChange,
  onClearSearch,
}: CommunityDiscussionsProps) {
  const { colors } = useTheme();
  const router = useAppRouter();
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

  let heading: string;
  if (activeTab === 'all') heading = content('discussions.allDiscussions');
  else if (activeTab === 'mine') heading = content('discussions.myDiscussions');
  else heading = categories[activeTab];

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
          onPress: () => onSortChange(option),
        })),
        { text: content('common.cancel'), style: 'cancel' as const },
      ],
    });
  };

  const emptyState = getEmptyState({
    content,
    searchQuery,
    ownOnly: activeTab === 'mine',
    onStartDiscussion: () => router.push('/discussion/new'),
    onClearSearch,
  });

  return (
    <View style={styles.discussionsSection}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
          {heading}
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

      {discussions.length === 0 ? (
        <EmptyState {...emptyState} />
      ) : (
        discussions.map(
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
