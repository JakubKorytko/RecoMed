import React from 'react';
import {
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import CommunityDiscussions from '#app/Community/CommunityDiscussions';
import { useContent } from '@src/context/ContentContext';
import ActivePhysiciansSection from '#app/Community/ActivePhysiciansSection';
import styles from './styles';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { CommunityScreenData } from './types';

function CommunityCompact({
  activeTab,
  setActiveTab,
  discussions,
  discussionsStatus,
  physicians,
  physiciansStatus,
  refreshing,
  searchQuery,
  setSearchQuery,
  showActivePhysicians,
  onRefresh,
  handlePhysicianPress,
  openAllPhysicians,
  openNewDiscussion,
  tabs,
}: CommunityScreenData) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            void onRefresh();
          }}
          tintColor={colors.primary[500]}
        />
      }
    >
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={content('community.searchPlaceholder')}
        />
      </View>

      {showActivePhysicians ? (
        <ActivePhysiciansSection
          physicians={physicians}
          physiciansStatus={physiciansStatus}
          isWide={false}
          onPhysicianPress={handlePhysicianPress}
          openAllPhysicians={openAllPhysicians}
        />
      ) : (
        <View style={styles.physiciansCtaContainer}>
          <Button
            title={content('community.searchPhysicians')}
            onPress={openAllPhysicians}
            icon={<Ionicons name="medical-outline" size={16} color="#FFFFFF" />}
            iconPosition="left"
            fullWidth
          />
        </View>
      )}

      <TabBar
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={(key: string) =>
          setActiveTab(key as DiscussionCategoryFilter)
        }
      />

      <ApiStatusView
        status={discussionsStatus}
        placeholderItemStyle={{
          minHeight: 220,
          borderRadius: 18,
        }}
        placeholderContainerStyle={{ paddingHorizontal: Sizes.spacing.lg }}
        placeholderListStyle={undefined}
        placeholderGap={Sizes.spacing.sm}
        placeholderCount={2}
      >
        <CommunityDiscussions
          discussions={discussions}
          activeTab={activeTab}
          searchQuery={searchQuery}
        />
      </ApiStatusView>

      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
        ]}
        onPress={openNewDiscussion}
      >
        <Ionicons name="add" size={28} color={colors.text.primary} />
      </TouchableOpacity>
    </ScrollView>
  );
}

export default CommunityCompact;
