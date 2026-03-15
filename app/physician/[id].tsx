import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import Avatar from '@components/Avatar';
import Card from '@components/Card';
import CaseCard from '@components/CaseCard';
import DiscussionCard from '@components/DiscussionCard';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, useAPI } from '@api';

type URLParams = {
  id: string;
};

type PhysicianTab = 'cases' | 'discussions';

function PhysicianProfileScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { currentUser } = useDataBank();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup } = useContent();
  const [activeTab, setActiveTab] = useState<PhysicianTab>('cases');
  const [isFollowing, setIsFollowing] = useState(false);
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

  const isOwnProfile = id === currentUser?.id?.toString();

  const handleMoreOptions = () => {
    const options = contentGroup('physician.options');
    const shareProfile = contentGroup('physician.shareProfile');
    const reportUser = contentGroup('physician.reportUser');
    const blockUser = contentGroup('physician.blockUser');
    const reasons = contentGroup('physician.reportUser.reasons');
    showModal({
      title: options.title,
      message: options.message,
      icon: 'ellipsis-horizontal',
      buttons: [
        {
          text: options.shareProfile,
          onPress: () => {
            try {
              void Share.share({
                title: physician?.name,
                message: shareProfile.shareMessage(
                  physician?.name || '',
                  physician?.specialization || '',
                  physician?.hospital || '',
                ),
              });
            } catch (_) {
              showModal({
                title: shareProfile.title,
                message: shareProfile.message,
                icon: 'link',
                iconColor: colors.success,
                buttons: [{ text: content('common.ok'), primary: true }],
              });
            }
          },
        },
        {
          text: options.reportUser,
          onPress: () =>
            showModal({
              title: reportUser.title,
              message: reportUser.message,
              icon: 'flag',
              iconColor: colors.warning,
              buttons: [
                { text: reasons.inappropriateContent },
                { text: reasons.spam },
                { text: reasons.fakeProfile },
                {
                  text: reasons.other,
                  onPress: () =>
                    showModal({
                      title: reportUser.submitted.title,
                      message: reportUser.submitted.message,
                      icon: 'checkmark-circle',
                      iconColor: colors.success,
                      buttons: [{ text: content('common.ok'), primary: true }],
                    }),
                },
                { text: content('common.cancel'), style: 'cancel' },
              ],
            }),
        },
        {
          text: options.blockUser,
          style: 'destructive',
          onPress: () =>
            showModal({
              title: blockUser.title,
              message: blockUser.message(physician?.name || ''),
              icon: 'ban',
              iconColor: colors.error,
              buttons: [
                { text: content('common.cancel'), style: 'cancel' },
                {
                  text: blockUser.block,
                  style: 'destructive',
                  onPress: () =>
                    showModal({
                      title: blockUser.blocked.title,
                      message: blockUser.blocked.message(physician?.name || ''),
                      icon: 'checkmark-circle',
                      iconColor: colors.success,
                      buttons: [{ text: content('common.ok'), primary: true }],
                    }),
                },
              ],
            }),
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const numericId = id ? parseInt(id, 10) : undefined;
  const cases = allCases.filter((c) => c.author.id === numericId);
  const discussions = allDiscussions.filter((d) => d.author.id === numericId);

  const handleMessage = () => {
    router.push(`/chat/new-${id}`);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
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
          loadingMessage={content('physician.loadingProfile')}
        >
          {physician ? (
            <>
              {/* Profile Header */}
              <View style={styles.profileHeader}>
                <Avatar
                  name={physician.name}
                  uri={physician.avatar}
                  size="xl"
                  isOnline={physician.isOnline}
                  showStatus
                />
                <Text style={[styles.name, { color: colors.text.primary }]}>
                  {physician.name}
                </Text>

                <View style={styles.credentialsRow}>
                  {physician.credentials.map((cred, index) => (
                    <View
                      key={index}
                      style={[
                        styles.credentialBadge,
                        { backgroundColor: colors.background.tertiary },
                      ]}
                    >
                      <Text
                        style={[
                          styles.credentialText,
                          { color: colors.text.secondary },
                        ]}
                      >
                        {cred}
                      </Text>
                    </View>
                  ))}
                </View>

                <View
                  style={[
                    styles.specializationBadge,
                    { backgroundColor: specColor + '20' },
                  ]}
                >
                  <View
                    style={[
                      styles.specializationDot,
                      { backgroundColor: specColor },
                    ]}
                  />
                  <Text
                    style={[styles.specializationText, { color: specColor }]}
                  >
                    {physician.specialization.charAt(0).toUpperCase() +
                      physician.specialization.slice(1)}
                  </Text>
                </View>

                <View style={styles.hospitalRow}>
                  <Ionicons
                    name="medical"
                    size={16}
                    color={colors.neutral[400]}
                  />
                  <Text
                    style={[
                      styles.hospitalText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {physician.hospital}
                  </Text>
                </View>

                <Text
                  style={[styles.experience, { color: colors.text.tertiary }]}
                >
                  {content(
                    'physician.yearsOfExperience',
                    physician.yearsOfExperience,
                  )}
                </Text>

                {/* Action Buttons */}
                {!isOwnProfile && (
                  <View style={styles.actionsRow}>
                    <TouchableOpacity
                      style={[
                        styles.messageButton,
                        { borderColor: colors.primary[500] },
                      ]}
                      onPress={handleMessage}
                    >
                      <Ionicons
                        name="chatbubble-outline"
                        size={20}
                        color={colors.primary[500]}
                      />
                      <Text
                        style={[
                          styles.messageButtonText,
                          { color: colors.primary[500] },
                        ]}
                      >
                        {content('physician.message')}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.followButton,
                        { backgroundColor: colors.primary[500] },
                        isFollowing && { backgroundColor: colors.success },
                      ]}
                      onPress={handleFollow}
                    >
                      <Ionicons
                        name={isFollowing ? 'checkmark' : 'person-add-outline'}
                        size={20}
                        color="#FFFFFF"
                      />
                      <Text style={styles.followButtonText}>
                        {isFollowing
                          ? content('physician.following')
                          : content('physician.follow')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              {/* Stats */}
              <View
                style={[
                  styles.statsContainer,
                  {
                    backgroundColor: colors.background.secondary,
                    borderColor: colors.border.default,
                  },
                ]}
              >
                <View style={styles.statItem}>
                  <Text
                    style={[styles.statValue, { color: colors.text.primary }]}
                  >
                    {physician.casesContributed}
                  </Text>
                  <Text
                    style={[styles.statLabel, { color: colors.text.tertiary }]}
                  >
                    {content('physician.cases')}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statDivider,
                    { backgroundColor: colors.border.default },
                  ]}
                />
                <View style={styles.statItem}>
                  <Text
                    style={[styles.statValue, { color: colors.text.primary }]}
                  >
                    {physician.discussionsStarted}
                  </Text>
                  <Text
                    style={[styles.statLabel, { color: colors.text.tertiary }]}
                  >
                    {content('physician.discussions')}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statDivider,
                    { backgroundColor: colors.border.default },
                  ]}
                />
                <View style={styles.statItem}>
                  <View style={styles.reputationRow}>
                    <Ionicons name="star" size={14} color={colors.warning} />
                    <Text
                      style={[styles.statValue, { color: colors.text.primary }]}
                    >
                      {physician.reputation.toLocaleString()}
                    </Text>
                  </View>
                  <Text
                    style={[styles.statLabel, { color: colors.text.tertiary }]}
                  >
                    {content('physician.reputation')}
                  </Text>
                </View>
              </View>

              {/* Bio */}
              <Card style={styles.bioCard}>
                <Text
                  style={[styles.sectionTitle, { color: colors.text.primary }]}
                >
                  {content('physician.about')}
                </Text>
                <Text
                  style={[styles.bioText, { color: colors.text.secondary }]}
                >
                  {physician.bio}
                </Text>
              </Card>

              {/* Member Since */}
              <View style={styles.memberSince}>
                <Ionicons
                  name="calendar-outline"
                  size={16}
                  color={colors.neutral[400]}
                />
                <Text
                  style={[
                    styles.memberSinceText,
                    { color: colors.text.tertiary },
                  ]}
                >
                  {content('physician.memberSince')}{' '}
                  {new Date(physician.joinedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
              </View>

              {/* Tabs */}
              <View
                style={[
                  styles.tabsContainer,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <TouchableOpacity
                  style={[
                    styles.tab,
                    activeTab === 'cases' && [
                      styles.activeTab,
                      { backgroundColor: colors.background.tertiary },
                    ],
                  ]}
                  onPress={() => setActiveTab('cases')}
                >
                  <Ionicons
                    name="folder-outline"
                    size={18}
                    color={
                      activeTab === 'cases'
                        ? colors.primary[500]
                        : colors.text.tertiary
                    }
                  />
                  <Text
                    style={[
                      styles.tabText,
                      { color: colors.text.tertiary },
                      activeTab === 'cases' && { color: colors.primary[500] },
                    ]}
                  >
                    {content('physician.cases')} ({cases.length})
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.tab,
                    activeTab === 'discussions' && [
                      styles.activeTab,
                      { backgroundColor: colors.background.tertiary },
                    ],
                  ]}
                  onPress={() => setActiveTab('discussions')}
                >
                  <Ionicons
                    name="chatbubbles-outline"
                    size={18}
                    color={
                      activeTab === 'discussions'
                        ? colors.primary[500]
                        : colors.text.tertiary
                    }
                  />
                  <Text
                    style={[
                      styles.tabText,
                      { color: colors.text.tertiary },
                      activeTab === 'discussions' && {
                        color: colors.primary[500],
                      },
                    ]}
                  >
                    {content('physician.discussions')} ({discussions.length})
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Content */}
              <View style={styles.contentSection}>
                {activeTab === 'cases' && (
                  <>
                    {cases.length === 0 ? (
                      <View style={styles.emptyState}>
                        <Ionicons
                          name="folder-open-outline"
                          size={48}
                          color={colors.neutral[500]}
                        />
                        <Text
                          style={[
                            styles.emptyText,
                            { color: colors.text.tertiary },
                          ]}
                        >
                          {content('physician.noCases')}
                        </Text>
                      </View>
                    ) : (
                      cases.map((caseData) => (
                        <CaseCard
                          key={caseData.id}
                          caseData={caseData}
                          onPress={() => router.push(`/case/${caseData.id}`)}
                        />
                      ))
                    )}
                  </>
                )}

                {activeTab === 'discussions' && (
                  <>
                    {discussions.length === 0 ? (
                      <View style={styles.emptyState}>
                        <Ionicons
                          name="chatbubbles-outline"
                          size={48}
                          color={colors.neutral[500]}
                        />
                        <Text
                          style={[
                            styles.emptyText,
                            { color: colors.text.tertiary },
                          ]}
                        >
                          {content('physician.noDiscussions')}
                        </Text>
                      </View>
                    ) : (
                      discussions.map((discussion) => (
                        <DiscussionCard
                          key={discussion.id}
                          discussion={discussion}
                          onPress={() =>
                            router.push(`/discussion/${discussion.id}`)
                          }
                        />
                      ))
                    )}
                  </>
                )}
              </View>
            </>
          ) : null}
        </ApiStatusView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...Typography.title.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.md,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xl,
    paddingHorizontal: Sizes.spacing.lg,
  },
  name: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.sm,
  },
  credentialsRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.md,
  },
  credentialBadge: {
    backgroundColor: Colors.neutral[800],
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: 4,
    borderRadius: Sizes.borderRadius.sm,
  },
  credentialText: {
    ...Typography.label.sm,
    color: Colors.text.secondary,
  },
  specializationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    marginBottom: Sizes.spacing.md,
  },
  specializationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Sizes.spacing.sm,
  },
  specializationText: {
    ...Typography.label.md,
    fontWeight: '600',
  },
  hospitalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.xs,
  },
  hospitalText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
  },
  experience: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginBottom: Sizes.spacing.lg,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Sizes.spacing.md,
  },
  messageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.primary[500],
  },
  messageButtonText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.spacing.sm,
    paddingHorizontal: Sizes.spacing.xl,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
    backgroundColor: Colors.primary[500],
  },
  followingButton: {
    backgroundColor: Colors.success,
  },
  followButtonText: {
    ...Typography.label.md,
    color: '#FFFFFF',
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: Colors.background.secondary,
    marginHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.lg,
    borderRadius: Sizes.borderRadius.lg,
    marginBottom: Sizes.spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.headline.sm,
    color: Colors.text.primary,
  },
  statLabel: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border.default,
  },
  reputationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bioCard: {
    marginHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  sectionTitle: {
    ...Typography.title.md,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.sm,
  },
  bioText: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  memberSince: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.lg,
  },
  memberSinceText: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: Sizes.spacing.lg,
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xs,
    marginBottom: Sizes.spacing.lg,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Sizes.spacing.xs,
    paddingVertical: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.md,
  },
  activeTab: {
    backgroundColor: Colors.background.tertiary,
  },
  tabText: {
    ...Typography.label.md,
    color: Colors.text.tertiary,
  },
  activeTabText: {
    color: Colors.primary[500],
  },
  contentSection: {
    paddingHorizontal: Sizes.spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxxl,
  },
  emptyText: {
    ...Typography.body.md,
    color: Colors.text.tertiary,
    marginTop: Sizes.spacing.md,
  },
});

export default PhysicianProfileScreen;
