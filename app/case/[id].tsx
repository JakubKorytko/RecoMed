import { useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import StickyKeyboardFooter from '@components/StickyKeyboardFooter';
import { useAppRouter } from '@navigation';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import ImageViewerModal from '#app/CaseDetail/ImageViewerModal';
import ReportModal from '@components/ReportModal';
import CaseNotFound from '#app/Cases/CaseNotFound';
import { APIStatus, callAPI, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import useCaseHeaderActions from '#app/CaseNew/useCaseHeaderActions';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useModal } from '@src/context/ModalContext';
import CommentInput from '#app/Cases/CaseComments/CommentInput';
import CaseDetails from '#app/Cases/CaseDetails';
import CaseDetailWide from '#app/CaseDetail/Wide';
import useCaseDetailCommentComposer from '#app/CaseDetail/useCaseDetailCommentComposer';
import styles from '#app/CaseDetail/styles';
import { CaseCommentScrollProvider } from '@src/context/CaseCommentScrollContext';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type { APITypes } from '@api';
import type { CaseDetailViewProps } from '#app/CaseDetail/types';
import type { URLParamsWithID } from '@src/types/misc';

function CaseDetailScreen() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useAppRouter();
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
  const {
    replyingTo,
    setReplyingToAndScroll,
    scrollView,
    setScrollView,
    postScrollCommentId,
    clearPostScrollComment,
    onCommentPostedFromInput,
  } = useCaseDetailCommentComposer(refreshCase);

  const [selectedImage, setSelectedImage] =
    useState<APITypes.Cases.CaseImage | null>(null);
  const [reportTarget, setReportTarget] = useState<ReportTarget>(null);

  useFocusEffect(
    // eslint-disable-next-line no-restricted-syntax -- useFocusEffect requires a stable callback reference
    useCallback(() => {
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

  if (caseStatus === APIStatus.success && !caseData) {
    return <CaseNotFound />;
  }

  const viewProps: CaseDetailViewProps | null = caseData
    ? {
        caseData,
        recommendations,
        recommendationsStatus,
        historyEvents,
        historyStatus,
        replyingTo,
        setReplyingTo: setReplyingToAndScroll,
        setSelectedImage,
        setReportTarget,
        refreshCase,
        refreshRecommendations,
        onApproveRecommendation,
        onStateTransition,
        onOpenRecommendations: openRecommendations,
        onCommentPosted: onCommentPostedFromInput,
      }
    : null;

  let caseContent: React.ReactNode = null;
  if (caseData && viewProps) {
    if (isWide) {
      caseContent = <CaseDetailWide {...viewProps} />;
    } else {
      caseContent = (
        <CaseDetails
          caseData={caseData}
          refreshCase={refreshCase}
          refreshRecommendations={refreshRecommendations}
          recommendations={recommendations}
          recommendationsStatus={recommendationsStatus}
          setReportTarget={setReportTarget}
          setSelectedImage={setSelectedImage}
          setReplyingTo={setReplyingToAndScroll}
          showManagementPanels
        />
      );
    }
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('cases.caseDetails')}
        showBack
        onBack={() => router.back()}
        rightActions={actions}
      />

      <ScrollView
        ref={setScrollView}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isWide ? styles.scrollContentWide : null,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <CaseCommentScrollProvider
          scrollView={scrollView}
          targetCommentId={postScrollCommentId}
          clearScrollTarget={clearPostScrollComment}
        >
          <ApiStatusView
            status={caseStatus}
            placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
            placeholderCount={12}
          >
            {caseContent}
          </ApiStatusView>
        </CaseCommentScrollProvider>
      </ScrollView>

      {caseData && !isWide ? (
        <StickyKeyboardFooter>
          <CommentInput
            replyingTo={replyingTo}
            clearReplyingTo={() => setReplyingToAndScroll(null)}
            onCommentPosted={onCommentPostedFromInput}
          />
        </StickyKeyboardFooter>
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
    </View>
  );
}

export default CaseDetailScreen;
