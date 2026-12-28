import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAppRouter } from '@navigation';
import openTagSearch from '@src/utils/openTagSearch';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import useSpecialty from '@src/utils/useSpecialty';
import Avatar from '@components/Avatar';
import Badge from '@components/Badge';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { getCaseCommentCount, getCaseImageCount } from '@src/utils/listMetrics';
import { scalePulse } from '@src/theme/animations';
import styles from './styles';
import { getStatusColors } from './helpers';
import type { CaseCardProps } from './types';
import type { AnimatedViewStyle } from '@src/theme/animations';

const ACCENT_IN: AnimatedViewStyle = {
  animationName: { from: { opacity: 0 }, to: { opacity: 1 } },
  animationDuration: '500ms',
  animationDelay: '350ms',
  animationFillMode: 'backwards',
};

const BADGE_FLASH = scalePulse({
  peak: 1.2,
  peakAt: 40,
  durationMs: 600,
  delayMs: 450,
});

const CaseCard = ({ caseData, onPress }: CaseCardProps) => {
  const { specialtyLine } = useSpecialty();
  const { colors } = useTheme();
  const router = useAppRouter();
  const { contentGroup, locale, content } = useContent();

  const statusColors = getStatusColors(colors);
  const currentStatusColors =
    statusColors[caseData.status] ?? statusColors.draft;
  const statusLabel = contentGroup('cases.status')[caseData.status];

  return (
    <Card onPress={onPress} variant="default">
      {caseData.isUrgent && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.urgentAccent,
            { backgroundColor: colors.error },
            ACCENT_IN,
          ]}
        />
      )}
      <View style={styles.header}>
        <View style={styles.authorInfo}>
          <Avatar
            name={caseData.author.name}
            uri={caseData.author.avatar}
            size="sm"
            isOnline={caseData.author.isOnline}
            showStatus
          />
          <View style={styles.authorTextContainer}>
            <Text style={[styles.authorName, { color: colors.text.primary }]}>
              {caseData.author.name}
            </Text>
            <Text
              style={[styles.specialization, { color: colors.text.secondary }]}
            >
              {specialtyLine(
                caseData.author.specialization,
                formatDateAndTime(caseData.createdAt, 'relativeDate', locale),
              )}
            </Text>
          </View>
        </View>
        <View style={styles.badges}>
          {caseData.isUrgent && (
            <Animated.View style={BADGE_FLASH}>
              <Badge
                label={content('cases.urgentLabel')}
                variant="error"
                size="sm"
              />
            </Animated.View>
          )}
        </View>
      </View>

      <Text
        style={[styles.title, { color: colors.text.primary }]}
        numberOfLines={2}
      >
        {caseData.title}
      </Text>
      <Text
        style={[styles.description, { color: colors.text.secondary }]}
        numberOfLines={3}
      >
        {caseData.description}
      </Text>

      <View
        style={[styles.patientInfo, { paddingLeft: 0, paddingHorizontal: 0 }]}
      >
        <Ionicons name="person-outline" size={14} color={colors.neutral[400]} />
        <Text style={[styles.patientText, { color: colors.text.secondary }]}>
          {content('common.patientAge', caseData.patientAge)}&nbsp;
          {content('common.gender', caseData.patientGender)}
        </Text>
        <View
          style={[styles.separator, { backgroundColor: colors.neutral[500] }]}
        />
        <Text
          style={[
            styles.patientText,
            styles.symptomsText,
            { color: colors.text.secondary },
          ]}
          numberOfLines={1}
        >
          {caseData.symptoms.slice(0, 3).join(', ')}
          {caseData.symptoms.length > 3 && ` +${caseData.symptoms.length - 3}`}
        </Text>
      </View>

      {getCaseImageCount(caseData) > 0 && (
        <View style={styles.imagesPreview}>
          <Ionicons
            name="images-outline"
            size={14}
            color={colors.primary[400]}
          />
          <Text style={[styles.imagesText, { color: colors.primary[400] }]}>
            {content('common.medicalImages', getCaseImageCount(caseData))}
          </Text>
        </View>
      )}

      <View style={styles.tags}>
        {caseData.tags.slice(0, 4).map((tag, index) => (
          <Pressable
            onPress={() => openTagSearch(router, 'cases', tag)}
            key={index}
            style={styles.tag}
          >
            <Text style={[styles.tagText, { color: colors.primary[400] }]}>
              #{tag}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={[styles.footer, { borderTopColor: colors.border.default }]}>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Ionicons
              name="eye-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.statText, { color: colors.text.secondary }]}>
              {caseData.views}
            </Text>
          </View>
          <View style={styles.stat}>
            <Ionicons
              name="heart-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.statText, { color: colors.text.secondary }]}>
              {caseData.likes}
            </Text>
          </View>
          <View style={styles.stat}>
            <Ionicons
              name="chatbubble-outline"
              size={16}
              color={colors.neutral[400]}
            />
            <Text style={[styles.statText, { color: colors.text.secondary }]}>
              {getCaseCommentCount(caseData)}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: currentStatusColors.bg },
          ]}
        >
          <Text
            style={[styles.statusText, { color: currentStatusColors.text }]}
          >
            {statusLabel}
          </Text>
        </View>
      </View>
    </Card>
  );
};

export default CaseCard;
