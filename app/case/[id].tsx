import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useModal } from '@src/context/ModalContext';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import CaseStatusBadge from '#app/CaseDetail/CaseStatusBadge';
import CaseAuthorCard from '#app/CaseDetail/CaseAuthorCard';
import CasePatientInfo from '#app/CaseDetail/CasePatientInfo';
import CaseSymptoms from '#app/CaseDetail/CaseSymptoms';
import CaseDescription from '#app/CaseDetail/CaseDescription';
import CaseMedications from '#app/CaseDetail/CaseMedications';
import CaseDiagnosis from '#app/CaseDetail/CaseDiagnosis';
import CaseProposedTreatment from '#app/CaseDetail/CaseProposedTreatment';
import CaseImages from '#app/CaseDetail/CaseImages';
import CaseTags from '#app/CaseDetail/CaseTags';
import CaseEngagementBar from '#app/CaseDetail/CaseEngagementBar';
import ImageViewerModal from '#app/CaseDetail/ImageViewerModal';
import CaseManagementPanels from '#app/CaseDetail/CaseManagementPanels';
import Sizes from '@src/theme/sizes';
import { APIStatus, callAPI, useAPI } from '@api';
import CaseNotFound from '#app/Cases/CaseNotFound';
import CaseComments from '#app/Cases/CaseComments';
import ReportModal from '@components/ReportModal';
import { useContent } from '@src/context/ContentContext';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';
import type { APITypes } from '@api';
import type { ReplyingTo } from '#app/Cases/CaseComments/types';

type URLParams = {
  id: string;
};

function CaseDetailScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { showModal } = useModal();
  const { currentUser } = useDataBank();
  const {
    value: caseData,
    status: caseStatus,
    refresh: refreshCase,
  } = useAPI('cases$getCaseById', {
    caseId: id,
  });
  const {
    value: historyEvents,
    status: historyStatus,
    refresh: refreshHistory,
  } = useAPI('cases$getCaseHistory', {
    caseId: id,
  });
  const {
    value: recommendations,
    status: recommendationsStatus,
    refresh: refreshRecommendations,
  } = useAPI('cases$getRecommendations', {
    caseId: id,
  });
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);
  const [localLikeState, setLocalLikeState] = useState<{
    likes: number;
    liked: boolean;
  } | null>(null);
  const [selectedImage, setSelectedImage] =
    useState<APITypes.Cases.CaseImage | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    targetType: APITypes.Reports.ReportTargetType;
    targetId: number;
    targetAuthorId?: number;
  } | null>(null);

  useFocusEffect(
    React.useCallback(() => {
      void refreshCase();
      void refreshRecommendations();
      return () => {};
    }, [refreshCase, refreshRecommendations]),
  );

  const handleLike = async () => {
    const result = await callAPI('cases$likeCase', {
      params: {
        caseId: id,
      },
      body: undefined,
    });
    if (result.status === APIStatus.success && result.value) {
      setLocalLikeState({
        likes: result.value.likes,
        liked: Boolean(result.value.liked),
      });
    }
  };
  const isLiked =
    localLikeState?.liked ??
    Boolean(caseData?.likedBy?.some((user) => user.id === currentUser?.id));
  const likesCount = localLikeState?.likes ?? caseData?.likes ?? 0;

  const handleSave = () => {
    showModal({
      title: content('common.comingSoonTitle'),
      message: content('common.comingSoonMessage'),
      icon: 'bookmark-outline',
      iconColor: colors.warning,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleShare = async () => {
    if (!caseData) return;

    try {
      await Share.share({
        title: caseData.title,
        message: content('cases.checkOutThisMedicalCase', {
          title: caseData.title,
          diagnosis: caseData.diagnosis,
        }),
      });
    } catch (_) {
      showModal({
        title: content('cases.shareCase'),
        message: content('cases.shareCaseMessage'),
        icon: 'share-outline',
        iconColor: colors.primary[500],
        buttons: [{ text: 'OK', primary: true }],
      });
    }
  };

  const handleReply = (
    commentId: string,
    authorName: string,
    commentContent: string,
  ) => {
    setReplyingTo({ id: commentId, name: authorName, content: commentContent });
  };

  const handleImagePress = (image: APITypes.Cases.CaseImage) => {
    setSelectedImage(image);
  };

  const closeImageViewer = () => {
    setSelectedImage(null);
  };

  const handleExportCase = async () => {
    const result = await callAPI('cases$exportCase', { caseId: id });
    if (result.status === APIStatus.success && result.value) {
      try {
        const exportPayload = JSON.stringify(result.value, null, 2);
        const exportBlob = new Blob([exportPayload], {
          type: 'application/json;charset=utf-8',
        });
        const downloadUrl = URL.createObjectURL(exportBlob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `case-${id}-compliance-export.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      } catch (downloadError) {
        console.error(
          'Could not download compliance export JSON:',
          downloadError,
        );
      }

      showModal({
        title: content('cases.exportSuccessTitle'),
        message: content('cases.exportSuccessMessage', {
          auditCount: result.value.auditEvents.length,
        }),
        icon: 'download-outline',
        iconColor: colors.primary[500],
        buttons: [{ text: 'OK', primary: true }],
      });
      return;
    }
    showModal({
      title: content('cases.exportFailedTitle'),
      message: content('cases.exportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: 'OK', primary: true }],
    });
  };

  const handleApproveRecommendation = async (recommendationId: number) => {
    const result = await callAPI('cases$approveRecommendation', {
      params: { caseId: id },
      body: { recommendationId },
    });
    if (result.status === APIStatus.success) {
      await refreshRecommendations();
      return;
    }
    showModal({
      title: content('cases.recommendationApprovalFailed'),
      message: content('cases.recommendationApprovalFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: 'OK', primary: true }],
    });
  };

  const handleStateTransition = async (toState: APITypes.Cases.CaseStatus) => {
    const result = await callAPI('cases$changeCaseState', {
      params: { caseId: id },
      body: { toState },
    });
    if (result.status === APIStatus.success) {
      await refreshCase();
      await refreshHistory();
      return;
    }
    showModal({
      title: content('cases.workflowUpdateFailed'),
      message: content('cases.workflowUpdateFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: 'OK', primary: true }],
    });
  };

  const handleSubmitReport = async (
    reason: string,
    details: string,
    options?: {
      removeAndResolve?: boolean;
      banDuration?: '1w' | '2w' | '1m' | '3m' | 'permanent';
    },
  ) => {
    if (!reportTarget) return;
    const createResult = await callAPI('reports$createReport', {
      body: {
        targetType: reportTarget.targetType,
        targetId: reportTarget.targetId,
        reason,
        details,
      },
    });
    if (
      createResult.status === APIStatus.success &&
      createResult.value &&
      options?.removeAndResolve
    ) {
      await callAPI('reports$resolveReport', {
        params: { reportId: createResult.value.id.toString() },
        body: {
          action: 'removed',
          reason: details || reason,
          category: 'moderation',
        },
      });
      if (options.banDuration && reportTarget.targetAuthorId) {
        await callAPI('user$banUser', {
          params: { userId: reportTarget.targetAuthorId.toString() },
          body: {
            duration: options.banDuration,
            reason: details || reason,
            category: 'moderation',
          },
        });
      }
    }
    if (createResult.status === APIStatus.success) {
      showModal({
        title: content('common.reportSubmitted'),
        message: content('common.reportSubmittedMessage'),
        icon: 'checkmark-circle-outline',
        iconColor: colors.success,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
      return;
    }
    showModal({
      title: content('common.reportFailedTitle'),
      message: content('common.reportFailedMessage'),
      icon: 'alert-circle-outline',
      iconColor: colors.error,
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const handleOpenRecommendations = () => {
    router.push(`/case/recommendations/${id}` as never);
  };

  if (caseStatus === APIStatus.success && !caseData) {
    return <CaseNotFound />;
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title={content('cases.caseDetails')}
        showBack
        onBack={() => router.back()}
        rightActions={[
          {
            icon: 'bookmark-outline',
            onPress: handleSave,
          },
          {
            icon: 'share-outline',
            onPress: () => {
              void handleShare();
            },
          },
          {
            icon: 'flag-outline',
            onPress: () =>
              setReportTarget({
                targetType: 'case',
                targetId: Number(id),
                targetAuthorId: caseData?.author.id,
              }),
          },
        ]}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={caseStatus}
          placeholderItemStyle={{ minHeight: 420, borderRadius: 18 }}
        >
          {caseData ? (
            <>
              <CaseStatusBadge
                status={caseData.status}
                isUrgent={caseData.isUrgent}
              />

              <Text style={[styles.title, { color: colors.text.primary }]}>
                {caseData.title}
              </Text>

              <CaseAuthorCard
                author={caseData.author}
                createdAt={caseData.createdAt}
              />

              <CasePatientInfo
                age={caseData.patientAge}
                gender={caseData.patientGender}
              />

              <CaseSymptoms symptoms={caseData.symptoms} />

              <CaseDescription description={caseData.description} />

              <CaseMedications medications={caseData.currentMedications} />

              {caseData.diagnosis && (
                <CaseDiagnosis diagnosis={caseData.diagnosis} />
              )}

              {caseData.proposedTreatment && (
                <CaseProposedTreatment treatment={caseData.proposedTreatment} />
              )}

              <CaseImages
                images={caseData.images}
                onImagePress={handleImagePress}
              />

              <CaseTags tags={caseData.tags} />
              <CaseManagementPanels
                caseData={caseData}
                historyEvents={historyEvents}
                historyStatus={historyStatus}
                recommendations={recommendations}
                recommendationsStatus={recommendationsStatus}
                currentUserRole={currentUser?.role}
                currentUserId={currentUser?.id}
                colors={colors}
                content={content}
                onApproveRecommendation={handleApproveRecommendation}
                onStateTransition={handleStateTransition}
                onExportCase={handleExportCase}
                onOpenRecommendations={handleOpenRecommendations}
              />

              <CaseEngagementBar
                likes={likesCount}
                views={caseData.views}
                commentsCount={caseData.comments.length}
                isLiked={isLiked}
                onLike={() => {
                  void handleLike();
                }}
              />

              {/* Comments Section */}
              <CaseComments
                caseData={caseData}
                onReply={handleReply}
                onReport={(targetType, targetId, targetAuthorId) =>
                  setReportTarget({
                    targetType,
                    targetId,
                    targetAuthorId,
                  })
                }
                onCommentsChanged={refreshCase}
              />
            </>
          ) : null}
        </ApiStatusView>
      </ScrollView>

      {/* Comment Input */}
      {caseData ? (
        <CaseComments.Input
          replyingTo={replyingTo}
          clearReplyingTo={() => setReplyingTo(null)}
          onCommentPosted={refreshCase}
        />
      ) : null}

      <ImageViewerModal
        visible={selectedImage !== null}
        image={selectedImage}
        onClose={closeImageViewer}
      />
      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        onSubmit={handleSubmitReport}
        enableModerationActions={
          currentUser?.role === 'admin' || currentUser?.role === 'moderator'
        }
      />
    </KeyboardAvoidingView>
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
    padding: Sizes.spacing.lg,
    paddingBottom: 100,
  },
  title: {
    ...Typography.headline.lg,
    color: Colors.text.primary,
    marginBottom: Sizes.spacing.lg,
  },
});

export default CaseDetailScreen;
