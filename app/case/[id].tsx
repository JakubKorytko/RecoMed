import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import { useAppRouter } from '@navigation';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import Header from '@components/Header';
import ImageViewerModal from '@components/ImageViewerModal';
import toViewedImage from '#app/CaseDetail/toViewedImage';
import ReportModal from '@components/ReportModal';
import CaseNotFound from '#app/Cases/CaseNotFound';
import CaseDetailCompact from '#app/CaseDetail/Compact';
import CaseDetailWide from '#app/CaseDetail/Wide';
import { APIStatus, callAPI, APISessionCache, useAPI } from '@api';
import { useContent } from '@src/context/ContentContext';
import useCaseHeaderActions from '#app/CaseNew/useCaseHeaderActions';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useModal } from '@src/context/ModalContext';
import { appendCaseComment } from '#app/Cases/CaseComments/helpers';
import useCaseDetailCommentComposer from '#app/CaseDetail/useCaseDetailCommentComposer';
import styles from '#app/CaseDetail/styles';
import { MeasuredRepliesExpandProvider } from '@src/context/MeasuredRepliesExpandRegistry';
import useOnChange from '@src/hooks/useOnChange';
import isMissingResource from '@src/utils/isMissingResource';
import type { ReportTarget } from '#app/Moderation/shared.types';
import type {
  CaseDetailScreenData,
  CaseDetailViewProps,
} from '#app/CaseDetail/types';
import type { APITypes } from '@api';
import type { URLParamsWithID } from '@src/types/misc';

function CaseDetailScreen() {
  const { id } = useLocalSearchParams<URLParamsWithID>();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content, contentGroup } = useContent();
  const { isWide } = useResponsiveLayout();
  const { showModal } = useModal();

  const { currentUser } = useDataBank();
  const {
    value: caseData,
    status: caseStatus,
    refresh: refreshCase,
    revalidate: revalidateCase,
  } = useAPI('cases$getCaseById', {
    caseId: id,
  });

  const {
    value: recommendations,
    status: recommendationsStatus,
    refresh: refreshRecommendations,
    revalidate: revalidateRecommendations,
  } = useAPI('cases$getRecommendations', {
    caseId: id,
  });
  const {
    value: historyEvents,
    status: historyStatus,
    refresh: refreshHistory,
    revalidate: revalidateHistory,
  } = useAPI('cases$getCaseHistory', { caseId: id });
  const [patchedComments, setPatchedComments] = useState<
    APITypes.Cases.CaseComment[] | null
  >(null);
  const [selectedImage, setSelectedImage] =
    useState<APITypes.Cases.CaseImage | null>(null);
  const [reportTarget, setReportTarget] = useState<ReportTarget>(null);
  // eslint-disable-next-line no-restricted-syntax -- Latest scroll offset for scroll-into-view
  const scrollOffsetYRef = useRef(0);

  const displayCaseData =
    caseData && patchedComments
      ? { ...caseData, comments: patchedComments }
      : caseData;

  useOnChange([caseData], () => setPatchedComments(null), { skipMount: true });

  const handleCommentPosted = (payload: {
    commentId: number;
    comment: APITypes.Cases.CaseComment;
  }) => {
    if (caseData) {
      setPatchedComments(appendCaseComment(caseData.comments, payload.comment));
    }
    void revalidateCase();
  };

  const {
    replyingTo,
    setReplyingToAndScroll,
    scrollView,
    setScrollView,
    postScrollCommentId,
    clearPostScrollComment,
    onCommentPostedFromInput,
  } = useCaseDetailCommentComposer(handleCommentPosted);

  useFocusEffect(
    // eslint-disable-next-line no-restricted-syntax -- useFocusEffect requires a stable callback reference
    useCallback(() => {
      void revalidateCase();
      void revalidateRecommendations();
      void revalidateHistory();
      return () => {};
    }, [revalidateCase, revalidateHistory, revalidateRecommendations]),
  );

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
      APISessionCache.invalidateCaseData(id);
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
      APISessionCache.invalidateCaseData(id);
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

  const onThreadScroll = (offsetY: number) => {
    scrollOffsetYRef.current = offsetY;
  };

  if (isMissingResource(caseStatus, displayCaseData)) {
    return <CaseNotFound />;
  }

  const caseViewProps: CaseDetailViewProps | null = displayCaseData
    ? {
        caseData: displayCaseData,
        recommendations,
        recommendationsStatus,
        historyEvents,
        historyStatus,
        replyingTo,
        setReplyingTo: setReplyingToAndScroll,
        setSelectedImage,
        setReportTarget,
        refreshCase,
        revalidateCase,
        refreshRecommendations,
        refreshHistory,
        onApproveRecommendation,
        onStateTransition,
        onOpenRecommendations: openRecommendations,
        onCommentPosted: onCommentPostedFromInput,
        setThreadScrollView: setScrollView,
        onThreadScroll,
      }
    : null;

  const screenData: CaseDetailScreenData = {
    caseStatus,
    onRetry: () => {
      void refreshCase();
    },
    caseViewProps,
    scrollView,
    setScrollView,
    getScrollOffset: () => scrollOffsetYRef.current,
    onScrollOffsetChange: (offsetY) => {
      scrollOffsetYRef.current = offsetY;
    },
    postScrollCommentId,
    clearPostScrollComment,
  };

  return (
    <MeasuredRepliesExpandProvider>
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title={
            !isWide && actions.length > 3
              ? content('cases.caseShort')
              : content('cases.caseDetails')
          }
          showBack
          onBack={() => router.back()}
          rightActions={caseData ? actions : undefined}
        />

        {isWide ? (
          <CaseDetailWide {...screenData} />
        ) : (
          <CaseDetailCompact {...screenData} />
        )}

        <ImageViewerModal
          image={toViewedImage(
            selectedImage,
            contentGroup('cases.imageTypeLabels'),
          )}
          onClose={() => setSelectedImage(null)}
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
    </MeasuredRepliesExpandProvider>
  );
}

export default CaseDetailScreen;
