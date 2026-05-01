import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, useAPI } from '@api';
import styles from './styles';
import type { RecentSearchesProps } from './types';

function RecentSearches({
  onSearch,
  onDeleteSearch,
  refreshTrigger,
}: RecentSearchesProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    value: recentSearches,
    status: recentSearchesStatus,
    refresh: refreshRecentSearches,
  } = useAPI('user$getRecentSearches', {
    placeholder: [],
  });

  useEffect(() => {
    if (refreshTrigger === undefined) {
      return;
    }
    void refreshRecentSearches();
  }, [refreshRecentSearches, refreshTrigger]);

  const hasLoadingState =
    recentSearchesStatus === APIStatus.loading ||
    recentSearchesStatus === APIStatus.idle;
  const hasErrorState =
    recentSearchesStatus === APIStatus.failed ||
    recentSearchesStatus === APIStatus.offline ||
    recentSearchesStatus === APIStatus.fatal;

  if (hasLoadingState) {
    return null;
  }

  if (hasErrorState) {
    return (
      <View style={styles.container}>
        <Text style={[styles.stateText, { color: colors.text.secondary }]}>
          {content('drugLookup.recentSearchesLoadFailed')}
        </Text>
        <TouchableOpacity
          style={[
            styles.retryButton,
            {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            },
          ]}
          onPress={() => {
            void refreshRecentSearches();
          }}
        >
          <Text
            style={[styles.retryButtonText, { color: colors.primary[500] }]}
          >
            {content('drugLookup.retryLoadRecentSearches')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (recentSearches.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={[styles.stateText, { color: colors.text.secondary }]}>
          {content('drugLookup.noRecentSearches')}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {recentSearches.map((search, index) => (
        <View key={index} style={styles.item}>
          <TouchableOpacity
            style={styles.searchHitArea}
            onPress={() => onSearch(search)}
          >
            <Ionicons
              name="time-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.text, { color: colors.text.secondary }]}>
              {search}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => onDeleteSearch(search)}
          >
            <Ionicons
              name="trash-outline"
              size={16}
              color={colors.text.tertiary}
            />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

export default RecentSearches;
