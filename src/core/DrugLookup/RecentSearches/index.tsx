import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { APIStatus, callAPI, useAPI } from '@api';
import styles from './styles';
import type { RecentSearchesProps } from './types';

function RecentSearches({
  onSearch,
  onDeleteSearch,
  refreshTrigger,
}: RecentSearchesProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const hover = { backgroundColor: colors.background.secondary };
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

  const clearAll = async () => {
    await callAPI('user$clearRecentSearches', {
      params: undefined,
      body: undefined,
    });
    await refreshRecentSearches();
  };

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
        <Interactive
          hoverStyle={hover}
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
        </Interactive>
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
      <Interactive
        style={styles.clearButton}
        hoverStyle={hover}
        onPress={() => {
          void clearAll();
        }}
      >
        <Text style={[styles.clearButtonText, { color: colors.primary[500] }]}>
          {content('drugLookup.clearRecentSearches')}
        </Text>
      </Interactive>
      <View
        style={[
          styles.list,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        {recentSearches.map((search, index) => (
          <View
            key={index}
            style={[
              styles.item,
              index < recentSearches.length - 1
                ? {
                    borderBottomWidth: 1,
                    borderBottomColor: colors.border.default,
                  }
                : null,
            ]}
          >
            <Interactive
              style={styles.searchHitArea}
              hoverStyle={hover}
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
            </Interactive>
            <Interactive
              style={styles.deleteButton}
              hoverStyle={hover}
              onPress={() => onDeleteSearch(search)}
            >
              <Ionicons
                name="trash-outline"
                size={16}
                color={colors.text.tertiary}
              />
            </Interactive>
          </View>
        ))}
      </View>
    </View>
  );
}

export default RecentSearches;
