import React, { useState } from 'react';
import {
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useContent } from '@src/context/ContentContext';
import useSubmitReport from '@components/ReportModal/useSubmitReport';
import values from '@src/values';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { BanDuration } from '#app/Moderation/shared.types';
import type { ReportModalProps } from '@components/ReportModal/types';

function ReportModal({
  visible,
  onClose,
  reportTarget,
  enableModerationActions = false,
}: ReportModalProps) {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { content, contentGroup } = useContent();
  const [selectedReason, setSelectedReason] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [removeAndResolve, setRemoveAndResolve] = useState(false);
  const [banDuration, setBanDuration] = useState<BanDuration | ''>('');

  const submitReport = useSubmitReport(reportTarget);

  const reasons = Object.values(contentGroup('common.reportReasons'));

  const reset = () => {
    setSelectedReason('');
    setDetails('');
    setSubmitting(false);
    setRemoveAndResolve(false);
    setBanDuration('');
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async () => {
    if (!selectedReason || submitting) return;
    setSubmitting(true);
    await submitReport(selectedReason, details.trim(), {
      removeAndResolve,
      banDuration: banDuration || undefined,
    });
    reset();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={[styles.overlay, isWide ? styles.overlayWide : null]}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.container,
                isWide ? styles.containerWide : null,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              <Text style={[styles.title, { color: colors.text.primary }]}>
                {content('common.reportContent')}
              </Text>
              <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
                {content('common.selectReason')}
              </Text>
              <View style={styles.reasonList}>
                {reasons.map((reason) => (
                  <TouchableOpacity
                    key={reason}
                    style={[
                      styles.reasonButton,
                      {
                        borderColor:
                          selectedReason === reason
                            ? colors.primary[500]
                            : colors.border.default,
                        backgroundColor:
                          selectedReason === reason
                            ? withAlpha(colors.primary[500], 'soft')
                            : colors.background.tertiary,
                      },
                    ]}
                    onPress={() => setSelectedReason(reason)}
                  >
                    <Text
                      style={[
                        styles.reasonText,
                        { color: colors.text.primary },
                      ]}
                    >
                      {reason}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TextInput
                style={[
                  styles.input,
                  {
                    color: colors.text.primary,
                    borderColor: colors.border.default,
                    backgroundColor: colors.background.tertiary,
                  },
                ]}
                value={details}
                onChangeText={setDetails}
                multiline
                placeholder={content('common.additionalDetailsOptional')}
                placeholderTextColor={colors.text.tertiary}
              />
              {enableModerationActions ? (
                <View style={styles.reasonList}>
                  <TouchableOpacity
                    style={[
                      styles.reasonButton,
                      {
                        borderColor: removeAndResolve
                          ? colors.error
                          : colors.border.default,
                        backgroundColor: removeAndResolve
                          ? withAlpha(colors.error, 'soft')
                          : colors.background.tertiary,
                      },
                    ]}
                    onPress={() => setRemoveAndResolve((prev) => !prev)}
                  >
                    <Text
                      style={[
                        styles.reasonText,
                        { color: colors.text.primary },
                      ]}
                    >
                      {content('moderation.removeContentAfterReport')}
                    </Text>
                  </TouchableOpacity>
                  {removeAndResolve ? (
                    <View style={styles.reasonList}>
                      {(['', ...values.banDuration] as const).map(
                        (duration) => (
                          <TouchableOpacity
                            key={`ban-duration-${duration || 'none'}`}
                            style={[
                              styles.reasonButton,
                              {
                                borderColor:
                                  banDuration === duration
                                    ? colors.primary[500]
                                    : colors.border.default,
                                backgroundColor:
                                  banDuration === duration
                                    ? withAlpha(colors.primary[500], 'soft')
                                    : colors.background.tertiary,
                              },
                            ]}
                            onPress={() => setBanDuration(duration)}
                          >
                            <Text
                              style={[
                                styles.reasonText,
                                { color: colors.text.primary },
                              ]}
                            >
                              {content('moderation.banOrNot', duration)}
                            </Text>
                          </TouchableOpacity>
                        ),
                      )}
                    </View>
                  ) : null}
                </View>
              ) : null}

              <View style={styles.actions}>
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    { borderColor: colors.border.default },
                  ]}
                  onPress={handleClose}
                >
                  <Text
                    style={[
                      styles.actionText,
                      { color: colors.text.secondary },
                    ]}
                  >
                    {content('common.cancel')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    { backgroundColor: colors.primary[500] },
                    (!selectedReason || submitting) && {
                      backgroundColor: colors.background.tertiary,
                    },
                  ]}
                  onPress={() => {
                    void handleSubmit();
                  }}
                  disabled={!selectedReason || submitting}
                >
                  <Text
                    style={[
                      styles.actionText,
                      { color: selectedReason ? '#fff' : colors.text.tertiary },
                    ]}
                  >
                    {content('common.submitReport')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

export default ReportModal;
