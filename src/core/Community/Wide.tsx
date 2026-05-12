import React from 'react';
import {
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import PhysicianCard from '@components/PhysicianCard';
import SearchBar from '@components/SearchBar';
import TabBar from '@components/TabBar';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import CommunityDiscussions from '#app/Community/CommunityDiscussions';
import styles from './styles';
import type { DiscussionCategoryFilter } from '@src/types/filters';
import type { CommunityScreenData } from './types';

function CommunityWide({
  content,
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
          <View style={styles.sectionWide}>
            <View style={[styles.sectionHeader, styles.sectionHeaderWide]}>
              <Text
                style={[styles.sectionTitle, { color: colors.text.primary }]}
              >
                {content('community.activePhysicians')}
              </Text>
              <TouchableOpacity onPress={openAllPhysicians}>
                <Text
                  style={[styles.seeAllText, { color: colors.primary[500] }]}
                >
                  {content('community.seeAll')}
                </Text>
              </TouchableOpacity>
            </View>
            <ApiStatusView
              status={physiciansStatus}
              placeholderItemStyle={{
                width: 164,
                minHeight: 88,
                borderRadius: 14,
              }}
              placeholderContainerStyle={{
                paddingHorizontal: 0,
              }}
              placeholderListStyle={{ flexDirection: 'row' }}
              placeholderGap={Sizes.spacing.sm}
              placeholderCount={3}
            >
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[
                  styles.physiciansScroll,
                  styles.physiciansScrollWide,
                ]}
              >
                {physicians
                  .filter((p) => p.isOnline)
                  .slice(0, 6)
                  .map((physician) => (
                    <PhysicianCard
                      key={physician.id}
                      physician={physician}
                      variant="compact"
                      onPress={() => handlePhysicianPress(physician)}
                    />
                  ))}
              </ScrollView>
            </ApiStatusView>
          </View>
        ) : null}
      </View>

      <ScrollView
        style={styles.wideScrollView}
        contentContainerStyle={styles.wideScrollContent}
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
