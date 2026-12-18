import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  shouldShowProfileFollowAction,
  shouldShowReputationSurfaces,
} from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { capitalize } from '@src/utils/formatters';
import Avatar from '@components/Avatar';
import Card from '@components/Card';
import withAlpha from '@src/theme/withAlpha';
import Interactive from '@components/Interactive';
import styles from './styles';
import type { PhysicianCardProps } from './types';
import type { APITypes } from '@api';

function PhysicianCardCompact({
  physician,
  onPress,
}: {
  physician: APITypes.User.UserListItem;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const specColor =
    colors.specializations[physician.specialization] || colors.primary[500];

  return (
    <Interactive
      style={[
        styles.compactContainer,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
      hoverStyle={{
        borderColor: withAlpha(colors.primary[500], 'intense'),
      }}
      hoverLift={3}
      onPress={onPress}
    >
      <Avatar
        name={physician.name}
        uri={physician.avatar}
        size="md"
        isOnline={physician.isOnline}
        showStatus
        pulseWhenOnline
      />
      <View style={styles.compactContent}>
        <Text
          style={[styles.compactName, { color: colors.text.primary }]}
          numberOfLines={1}
        >
          {physician.name}
        </Text>
        <Text
          style={[styles.compactRole, { color: specColor }]}
          numberOfLines={1}
        >
          {capitalize(physician.specialization)}
        </Text>
      </View>
    </Interactive>
  );
}

function PhysicianCardFull({
  physician,
  stats,
  onPress,
}: {
  physician: APITypes.User.UserProfile;
  stats?: APITypes.User.UserStats;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const { content } = useContent();
  const showExtendedProfile = shouldShowReputationSurfaces();
  const showFollowAction = shouldShowProfileFollowAction();
  const specColor =
    colors.specializations[physician.specialization] || colors.primary[500];

  return (
    <Card onPress={onPress} variant="default">
      <View style={styles.header}>
        <Avatar
          name={physician.name}
          uri={physician.avatar}
          size="lg"
          isOnline={physician.isOnline}
          showStatus
        />
        <View style={styles.headerInfo}>
          <Text style={[styles.name, { color: colors.text.primary }]}>
            {physician.name}
          </Text>
          <View style={styles.credentialsRow}>
            {physician.credentials.slice(0, 3).map((cred, index) => (
              <View
                key={index}
                style={[
                  styles.credential,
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
        </View>
      </View>

      <View
        style={[
          styles.specializationBadge,
          { backgroundColor: withAlpha(specColor, 'medium') },
        ]}
      >
        <View
          style={[styles.specializationDot, { backgroundColor: specColor }]}
        />
        <Text style={[styles.specializationText, { color: specColor }]}>
          {capitalize(physician.specialization)}
        </Text>
        <Text style={[styles.experienceText, { color: colors.text.tertiary }]}>
          {content('physician.yearsOfExperience', physician.yearsOfExperience)}
        </Text>
      </View>

      <Text style={[styles.hospital, { color: colors.text.secondary }]}>
        <Ionicons name="medical" size={12} color={colors.neutral[400]} />{' '}
        {physician.hospital}
      </Text>

      <Text
        style={[styles.bio, { color: colors.text.tertiary }]}
        numberOfLines={2}
      >
        {physician.bio}
      </Text>

      <View style={[styles.stats, { borderColor: colors.border.default }]}>
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: colors.text.primary }]}>
            {stats?.casesContributed ?? '—'}
          </Text>
          <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
            {content('physician.cases')}
          </Text>
        </View>
        <View
          style={[
            styles.statDivider,
            { backgroundColor: colors.border.default },
          ]}
        />
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: colors.text.primary }]}>
            {stats?.discussionsStarted ?? '—'}
          </Text>
          <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
            {content('physician.discussions')}
          </Text>
        </View>
        {showExtendedProfile ? (
          <>
            <View
              style={[
                styles.statDivider,
                { backgroundColor: colors.border.default },
              ]}
            />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: colors.text.primary }]}>
                {(stats?.reputation ?? 0).toLocaleString()}
              </Text>
              <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
                {content('physician.reputation')}
              </Text>
            </View>
          </>
        ) : null}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionButton, { borderColor: colors.primary[500] }]}
        >
          <Ionicons
            name="chatbubble-outline"
            size={18}
            color={colors.primary[500]}
          />
          <Text style={[styles.actionText, { color: colors.primary[500] }]}>
            {content('physician.message')}
          </Text>
        </TouchableOpacity>
        {showFollowAction ? (
          <TouchableOpacity
            style={[
              styles.actionButton,
              styles.primaryAction,
              { backgroundColor: colors.primary[500] },
            ]}
          >
            <Ionicons name="person-add-outline" size={18} color="#FFFFFF" />
            <Text style={[styles.actionText, styles.primaryActionText]}>
              {content('physician.follow')}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </Card>
  );
}

function PhysicianCard(props: PhysicianCardProps) {
  if (props.variant === 'compact') {
    return (
      <PhysicianCardCompact
        physician={props.physician}
        onPress={props.onPress}
      />
    );
  }

  return (
    <PhysicianCardFull
      physician={props.physician}
      stats={'stats' in props ? props.stats : undefined}
      onPress={props.onPress}
    />
  );
}

export default PhysicianCard;
