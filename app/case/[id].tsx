import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import ImageViewerModal from '#app/CaseDetail/ImageViewerModal';
import Sizes from '@src/theme/sizes';
import { APIStatus, useAPI } from '@api';
import CaseNotFound from '#app/Cases/CaseNotFound';
import CaseComments from '#app/Cases/CaseComments';
import ReportModal from '@components/ReportModal';
import { useContent } from '@src/context/ContentContext';
import Colors from '@src/theme/colors';
import useCaseHeaderActions from '#app/CaseNew/useCaseHeaderActions';
import CaseDetails from '#app/Cases/CaseDetails';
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
      return () => {};
    }, [refreshCase, refreshRecommendations]),
  );

  const closeImageViewer = () => {
    setSelectedImage(null);
  };

  const actions = useCaseHeaderActions({
    id,
    caseData,
    setReportTarget,
  });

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
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ApiStatusView
          status={caseStatus}
          placeholderItemStyle={{ minHeight: 100, borderRadius: 18 }}
          placeholderCount={12}
        >
          {caseData && (
            <CaseDetails
              caseData={caseData}
              refreshCase={refreshCase}
              recommendations={recommendations}
              recommendationsStatus={recommendationsStatus}
              refreshRecommendations={refreshRecommendations}
              setReportTarget={setReportTarget}
              setSelectedImage={setSelectedImage}
              setReplyingTo={setReplyingTo}
            />
          )}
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
});

export default CaseDetailScreen;
