import { View, Text } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import {
  isApprovalBlockedByWarning,
  isRecommendationApprover,
} from '#app/CaseDetail/recommendationAccess';
import Button from '@components/Button';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { RecommendationProps } from '#app/Recommendations/Recommendation/types';

function Recommendation({
  item,
  caseData,
  handleApprove,
  handleDeleteRecommendation,
  startOverride,
  canManage,
}: RecommendationProps) {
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
      style={[styles.card, { backgroundColor: colors.background.secondary }]}
    >
      <Text style={[styles.body, { color: colors.text.primary }]}>
        {item.text}
      </Text>
      {item.isFinal ? (
        <Text style={[styles.finalBadge, { color: colors.success }]}>
          Final recommendation
        </Text>
      ) : null}
      <Text style={[styles.meta, { color: colors.text.secondary }]}>
        {content('cases.confidenceLabel', {
          confidence: Math.round(item.confidence * 100),
        })}
      </Text>
      <Text style={[styles.meta, { color: colors.text.secondary }]}>
        {content(`cases.warningStates.${item.warningState}`)}
      </Text>
      {item.rationale ? (
        <Text style={[styles.meta, { color: colors.text.secondary }]}>
          {item.rationale}
        </Text>
      ) : null}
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
              style={styles.actionButton}
            />
          ) : null}
          {canManage ? (
            <>
              <Button
                title="Override"
                onPress={() => {
                  startOverride(item);
                }}
                variant="outline"
                size="md"
                style={styles.actionButton}
              />
              <Button
                title="Delete"
                onPress={() => {
                  void handleDeleteRecommendation(item.id);
                }}
                variant="outline"
                size="md"
                style={styles.actionButton}
              />
            </>
          ) : null}
        </View>
      ) : null}
      {canApprove && approvalBlockedByWarning && !isAdmin ? (
        <Text style={[styles.meta, { color: colors.error }]}>
          Approval is blocked by warning state. Use override or escalation.
        </Text>
      ) : null}
    </View>
  );
}

export default Recommendation;
