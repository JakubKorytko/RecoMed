import { View, Text } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import {
  isApprovalBlockedByWarning,
  isRecommendationApprover,
} from '#app/CaseDetail/recommendationAccess';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import RecommendationEvidenceSection from './EvidenceSection';
import type { RecommendationProps } from './types';

function Recommendation(props: RecommendationProps) {
  const {
    item,
    caseId,
    caseData,
    handleApprove,
    handleDeleteRecommendation,
    startOverride,
    canManage,
  } = props;
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();
  const canApprove = isRecommendationApprover({
    role: currentUser?.role,
    currentUserId: currentUser?.id,
    caseData: caseData ?? undefined,
  });
  const isAdmin = currentUser?.role === 'admin';
  const approvalBlockedByWarning = isApprovalBlockedByWarning(
    item.warningState,
  );

  return (
    <View
      key={item.id}
      style={[
        styles.card,
        {
          backgroundColor: colors.background.primary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <Text style={[styles.body, { color: colors.text.primary }]}>
        {item.text}
      </Text>
      <View style={styles.badgeRow}>
        {item.isFinal ? (
          <View
            style={[
              styles.badge,
              {
                borderColor: withAlpha(colors.success, 'medium'),
                backgroundColor: withAlpha(colors.success, 'subtle'),
              },
            ]}
          >
            <Text style={[styles.badgeText, { color: colors.success }]}>
              {content('recommendations.finalRecommendation')}
            </Text>
          </View>
        ) : null}
        <View style={[styles.badge, { borderColor: colors.border.default }]}>
          <Text style={[styles.badgeText, { color: colors.text.secondary }]}>
            {content('cases.confidenceLabel', {
              confidence: Math.round(item.confidence * 100),
            })}
          </Text>
        </View>
        <View style={[styles.badge, { borderColor: colors.border.default }]}>
          <Text style={[styles.badgeText, { color: colors.text.secondary }]}>
            {content(`cases.warningStates.${item.warningState}`)}
          </Text>
        </View>
      </View>
      {item.rationale ? (
        <Text style={[styles.meta, { color: colors.text.secondary }]}>
          {item.rationale}
        </Text>
      ) : null}

      <RecommendationEvidenceSection caseId={caseId} draftId={item.id} />

      {!item.isFinal ? (
        <View style={styles.row}>
          {canApprove ? (
            <Button
              title={content('cases.approveRecommendation')}
              onPress={() => {
                void handleApprove(item.id);
              }}
              variant="primary"
              size="md"
              disabled={!isAdmin && approvalBlockedByWarning}
            />
          ) : null}
          {canManage ? (
            <>
              <Button
                title={content('common.override')}
                onPress={() => {
                  startOverride(item);
                }}
                variant="outline"
                size="md"
              />
              <Button
                title={content('common.delete')}
                onPress={() => {
                  void handleDeleteRecommendation(item.id);
                }}
                variant="outline"
                size="md"
              />
            </>
          ) : null}
        </View>
      ) : null}
      {canApprove && approvalBlockedByWarning && !isAdmin ? (
        <Text style={[styles.meta, styles.blocked, { color: colors.error }]}>
          {content('recommendations.approvalIsBlocked')}
        </Text>
      ) : null}
    </View>
  );
}

export default Recommendation;
