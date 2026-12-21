import React, { useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import FlatList from '@components/FlatList';
import EmptyState from '@components/EmptyState';
import Interactive from '@components/Interactive';
import ApiStatusView from '@components/ApiStatusView';
import { useAPI } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';

function SavedPostsScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();
  const {
    value: posts,
    status,
    refresh,
  } = useAPI('user$getSavedPosts', { placeholder: [] });

  useFocusEffect(
    // eslint-disable-next-line no-restricted-syntax -- useFocusEffect requires a stable callback reference
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <Header
        title={content('savedPosts.title')}
        showBack
        onBack={() => router.back()}
      />
      <ApiStatusView
        status={status}
        placeholderItemStyle={{ minHeight: 72, borderRadius: 14 }}
      >
        <FlatList
          data={posts}
          keyExtractor={(item) => `${item.targetType}-${item.targetId}`}
          contentContainerStyle={[styles.list, isWide ? styles.listWide : null]}
          ListEmptyComponent={
            <EmptyState
              icon="bookmark-outline"
              title={content('savedPosts.emptyTitle')}
              description={content('savedPosts.emptyDescription')}
            />
          }
          renderItem={({ item }) => (
            <Interactive
              onPress={() =>
                router.push(`/${item.targetType}/${item.targetId}`)
              }
              style={[
                styles.row,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              <Ionicons
                name={
                  item.targetType === 'case'
                    ? 'medkit-outline'
                    : 'chatbubbles-outline'
                }
                size={22}
                color={colors.primary[500]}
              />
              <View style={styles.rowText}>
                <Text
                  style={[styles.rowTitle, { color: colors.text.primary }]}
                  numberOfLines={2}
                >
                  {item.title}
                </Text>
                <Text
                  style={[styles.rowMeta, { color: colors.text.secondary }]}
                >
                  {content(`savedPosts.type.${item.targetType}`)} -{' '}
                  {item.authorName}
                </Text>
              </View>
            </Interactive>
          )}
        />
      </ApiStatusView>
    </View>
  );
}

export default SavedPostsScreen;
