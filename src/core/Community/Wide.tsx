import React from 'react';
import { RefreshControl, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScrollView from '@components/ScrollView';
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

function CommunityWide({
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
  tabs,
}: CommunityScreenData) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.wideShell}>
      <View style={styles.wideSidebar}>
        <View style={styles.searchContainerWide}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={content('community.searchPlaceholder')}
          />
        </View>

        {showActivePhysicians ? null : (
          <View style={styles.physiciansCtaContainerWide}>
            <Button
              title={content('community.searchPhysicians')}
              onPress={openAllPhysicians}
              icon={
                <Ionicons name="medical-outline" size={16} color="#FFFFFF" />
              }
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
          wrapOnWide
        />

        {showActivePhysicians ? (
          <ActivePhysiciansSection
            physicians={physicians}
            physiciansStatus={physiciansStatus}
            isWide
            onPhysicianPress={handlePhysicianPress}
            openAllPhysicians={openAllPhysicians}
          />
        ) : null}
      </View>

      <ScrollView
        style={styles.wideScrollView}
        contentContainerStyle={styles.wideScrollContent}
        showsVerticalScrollIndicator={true}
        scrollBarTrackInset={{ bottom: 56 }}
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
        <ApiStatusView
          status={discussionsStatus}
          placeholderItemStyle={{
            minHeight: 220,
            borderRadius: 18,
          }}
          placeholderContainerStyle={{
            paddingHorizontal: 0,
          }}
          placeholderListStyle={undefined}
          placeholderGap={Sizes.spacing.sm}
          placeholderCount={2}
          viewStyle={{ width: '100%', flex: 1 }}
        >
          <CommunityDiscussions
            discussions={discussions}
            activeTab={activeTab}
            searchQuery={searchQuery}
          />
        </ApiStatusView>
      </ScrollView>
    </View>
  );
}

export default CommunityWide;
