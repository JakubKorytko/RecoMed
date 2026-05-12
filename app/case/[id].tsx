import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import ImageViewerModal from '#app/CaseDetail/ImageViewerModal';
import CaseManagementPanels from '#app/CaseDetail/CaseManagementPanels';
import Sizes from '@src/theme/sizes';
import { APIStatus, callAPI, useAPI } from '@api';
import CaseNotFound from '#app/Cases/CaseNotFound';
import CaseComments from '#app/Cases/CaseComments';
import ReportModal from '@components/ReportModal';
import { useContent } from '@src/context/ContentContext';
import Colors from '@src/theme/colors';
import useCaseHeaderActions from '#app/CaseNew/useCaseHeaderActions';
import CaseDetails from '#app/Cases/CaseDetails';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useModal } from '@src/context/ModalContext';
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
  const { isWide } = useResponsiveLayout();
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
    value: recommendations,
    status: recommendationsStatus,
    refresh: refreshRecommendations,
  } = useAPI('cases$getRecommendations', {
    caseId: id,
  });
  const {
    value: historyEvents,
    status: historyStatus,
    refresh: refreshHistory,
  } = useAPI('cases$getCaseHistory', {
    caseId: id,
  });
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);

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
      void refreshHistory();
      return () => {};
    }, [refreshCase, refreshHistory, refreshRecommendations]),
  );

  const closeImageViewer = () => {
    setSelectedImage(null);
  };

  const actions = useCaseHeaderActions({
    id,
    caseData,
    setReportTarget,
  });

  const onApproveRecommendation = async (recommendationId: number) => {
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
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const onStateTransition = async (toState: APITypes.Cases.CaseStatus) => {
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
      buttons: [{ text: content('common.ok'), primary: true }],
    });
  };

  const openRecommendations = () => {
    router.push(`/case/recommendations/${id}`);
  };

  let caseContent: React.ReactNode = null;
  if (caseData) {
    if (isWide) {
      caseContent = (
        <View style={styles.wideLayout}>
          <View style={styles.primaryColumn}>
            <CaseDetails
              caseData={caseData}
              refreshCase={refreshCase}
              recommendations={recommendations}
              recommendationsStatus={recommendationsStatus}
              refreshRecommendations={refreshRecommendations}
              setReportTarget={setReportTarget}
              setSelectedImage={setSelectedImage}
              setReplyingTo={setReplyingTo}
              showManagementPanels={false}
              showCommentsSection={false}
            />

            <View
              style={[
                styles.panelSurface,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              <CaseComments
                caseData={caseData}
                onReply={(
                  commentId: string,
                  authorName: string,
                  commentContent: string,
                ) => {
                  setReplyingTo({
                    id: commentId,
                    name: authorName,
                    content: commentContent,
                  });
                }}
                onReport={(targetType, targetId, targetAuthorId) =>
                  setReportTarget({
                    targetType,
                    targetId,
                    targetAuthorId,
                  })
                }
                onCommentsChanged={refreshCase}
              />

              <CaseComments.Input
                replyingTo={replyingTo}
                clearReplyingTo={() => setReplyingTo(null)}
                onCommentPosted={refreshCase}
              />
            </View>
          </View>

          <View
            style={[
              styles.secondaryColumn,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            <CaseManagementPanels
              caseData={caseData}
              historyEvents={historyEvents}
              historyStatus={historyStatus}
              recommendations={recommendations}
              recommendationsStatus={recommendationsStatus}
              onApproveRecommendation={onApproveRecommendation}
              onStateTransition={onStateTransition}
              onOpenRecommendations={openRecommendations}
            />
          </View>
        </View>
      );
    } else {
      caseContent = (
        <CaseDetails
          caseData={caseData}
          refreshCase={refreshCase}
          recommendations={recommendations}
          recommendationsStatus={recommendationsStatus}
          refreshRecommendations={refreshRecommendations}
          setReportTarget={setReportTarget}
          setSelectedImage={setSelectedImage}
          setReplyingTo={setReplyingTo}
          showManagementPanels
        />
      );
    }
  }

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
        rightActions={actions}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide ? styles.scrollContentWide : null,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={caseStatus}
          placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
          placeholderCount={12}
        >
          {caseContent}
        </ApiStatusView>
      </ScrollView>

      {/* Comment Input */}
      {caseData && !isWide ? (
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
        reportTarget={reportTarget}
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
  scrollContentWide: {
    padding: Sizes.spacing.xl,
    paddingBottom: Sizes.spacing.xxl,
  },
  wideLayout: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: Sizes.spacing.xl,
    width: '100%',
    maxWidth: 1440,
    alignSelf: 'center',
  },
  primaryColumn: {
    flexGrow: 1.6,
    flexShrink: 1,
    flexBasis: 560,
    minWidth: 520,
  },
  secondaryColumn: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 360,
    minWidth: 360,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    gap: Sizes.spacing.md,
  },
  panelSurface: {
    width: '100%',
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.md,
    gap: Sizes.spacing.md,
  },
});

export default CaseDetailScreen;
