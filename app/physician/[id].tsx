import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import PhysicianBio from '#app/PhysicianProfile/PhysicianBio';
import PhysicianContent from '#app/PhysicianProfile/PhysicianContent';
import PhysicianMemberSince from '#app/PhysicianProfile/PhysicianMemberSince';
import PhysicianProfileHeader from '#app/PhysicianProfile/PhysicianProfileHeader';
import PhysicianStats from '#app/PhysicianProfile/PhysicianStats';
import PhysicianTabs from '#app/PhysicianProfile/PhysicianTabs';
import usePhysicianProfileActions from '#app/PhysicianProfile/usePhysicianProfileActions';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import { APIStatus, callAPI, useAPI } from '@api';
import styles from '#app/PhysicianProfile/PhysicianScreen/styles';
import type { PhysicianTab } from '#app/PhysicianProfile/types';

type URLParams = {
  id: string;
};

function PhysicianProfileScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { currentUser } = useDataBank();
  const { colors } = useTheme();
  const { content } = useContent();
  const [activeTab, setActiveTab] = useState<PhysicianTab>('cases');
  const [followOverride, setFollowOverride] = useState<boolean | null>(null);
  const { value: physician, status: physicianStatus } = useAPI(
    'user$getUserById',
    {
      userId: id,
    },
  );
  const { value: allCases } = useAPI('cases$getAllCases', {
    placeholder: [],
  });
  const { value: allDiscussions } = useAPI('discussions$getAllDiscussions', {
    placeholder: [],
  });

  const { handleMoreOptions, handleMessage } = usePhysicianProfileActions({
    physician,
  });

  const isOwnProfile = id === currentUser?.id?.toString();
  const isFollowing =
    followOverride ??
    Boolean(physician?.followers?.includes(currentUser?.id ?? -1));
  const numericId = id ? parseInt(id, 10) : undefined;
  const cases = allCases.filter((c) => c.author.id === numericId);
  const discussions = allDiscussions.filter((d) => d.author.id === numericId);

  const handleFollow = () => {
    if (!physician) return;
    void (async () => {
      const result = await callAPI('user$toggleFollow', {
        params: { userId: physician.id.toString() },
        body: undefined,
      });
      if (result.status === APIStatus.success && result.value) {
        setFollowOverride(result.value.following);
      }
    })();
  };

  if (physicianStatus === APIStatus.success && !physician) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title={content('physician.notFound.title')}
          showBack
          onBack={() => router.back()}
        />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            {content('physician.notFound.message')}
          </Text>
        </View>
      </View>
    );
  }

  const specColor = physician
    ? colors.specializations[
        physician.specialization as keyof typeof colors.specializations
      ] || colors.primary[500]
    : colors.primary[500];

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('physician.title')}
        showBack
        onBack={() => router.back()}
        rightAction={{
          icon: 'ellipsis-horizontal',
          onPress: handleMoreOptions,
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={physicianStatus}
          placeholderItemStyle={{ minHeight: 420, borderRadius: 18 }}
          placeholderContainerStyle={{ paddingHorizontal: 0 }}
        >
          {physician ? (
            <>
              <PhysicianProfileHeader
                physician={physician}
                specColor={specColor}
                isOwnProfile={isOwnProfile}
                isFollowing={isFollowing}
                onMessage={() => {
                  void handleMessage();
                }}
                onFollow={handleFollow}
              />
              <PhysicianStats physician={physician} />
              <PhysicianBio bio={physician.bio} />
              <PhysicianMemberSince joinedAt={physician.joinedAt} />
              <PhysicianTabs
                activeTab={activeTab}
                casesCount={cases.length}
                discussionsCount={discussions.length}
                onChange={setActiveTab}
              />
              <PhysicianContent
                activeTab={activeTab}
                cases={cases}
                discussions={discussions}
                onCasePress={(caseId) => router.push(`/case/${caseId}`)}
                onDiscussionPress={(discussionId) =>
                  router.push(`/discussion/${discussionId}`)
                }
              />
            </>
          ) : null}
        </ApiStatusView>
      </ScrollView>
    </View>
  );
}

export default PhysicianProfileScreen;
