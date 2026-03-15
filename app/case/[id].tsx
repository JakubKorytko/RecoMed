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
import { useModal } from '@src/context/ModalContext';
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
import Sizes from '@src/theme/sizes';
import { APIStatus, callAPI, useAPI } from '@api';
import CaseNotFound from '#app/Cases/CaseNotFound';
import CaseComments from '#app/Cases/CaseComments';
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
  const { value: caseData, status: caseStatus } = useAPI('cases$getCaseById', {
    caseId: id,
  });
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [selectedImage, setSelectedImage] =
    useState<APITypes.Cases.CaseImage | null>(null);

  const handleLike = async () => {
    await callAPI('cases$likeCase', {
      params: {
        caseId: id,
      },
      body: undefined,
    });
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    showModal({
      title: isSaved
        ? content('cases.removedFromSaved')
        : content('cases.caseSaved'),
      message: isSaved
        ? content('cases.caseRemovedFromSaved')
        : content('cases.caseSavedMessage'),
      icon: isSaved ? 'bookmark-outline' : 'bookmark',
      iconColor: colors.primary[500],
      buttons: [{ text: 'OK', primary: true }],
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

  const handleReply = (commentId: string, authorName: string) => {
    setReplyingTo({ id: commentId, name: authorName });
  };

  const handleImagePress = (image: APITypes.Cases.CaseImage) => {
    setSelectedImage(image);
  };

  const closeImageViewer = () => {
    setSelectedImage(null);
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
            icon: isSaved ? 'bookmark' : 'bookmark-outline',
            onPress: handleSave,
          },
          {
            icon: 'share-outline',
            onPress: () => {
              void handleShare();
            },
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
          loadingMessage={content('cases.loadingCase')}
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

              <CaseEngagementBar
                likes={caseData.likes}
                views={caseData.views}
                commentsCount={caseData.comments.length}
                isLiked={isLiked}
                onLike={() => {
                  void handleLike();
                }}
              />

              {/* Comments Section */}
              <CaseComments caseData={caseData} onReply={handleReply} />
            </>
          ) : null}
        </ApiStatusView>
      </ScrollView>

      {/* Comment Input */}
      {caseData ? (
        <CaseComments.Input
          replyingTo={replyingTo}
          clearReplyingTo={() => setReplyingTo(null)}
        />
      ) : null}

      <ImageViewerModal
        visible={selectedImage !== null}
        image={selectedImage}
        onClose={closeImageViewer}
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
