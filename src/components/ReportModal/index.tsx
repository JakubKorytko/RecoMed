import React, { useState } from 'react';
import {
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import KeyboardAwareScrollView from '@components/KeyboardAvoidingView';
import ModalKeyboardRoot from '@components/KeyboardAvoidingView/ModalKeyboardRoot';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useContent } from '@src/context/ContentContext';
import useSubmitReport from '@components/ReportModal/useSubmitReport';
import withAlpha from '@src/theme/withAlpha';
import CharCount from '@components/CharCount';
import INPUT_LIMITS from '@src/constants/inputLimits';
import styles from './styles';
import ModerationOptions from './ModerationOptions';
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
      <ModalKeyboardRoot style={styles.keyboardRoot}>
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
                <View style={styles.body}>
                  <KeyboardAwareScrollView
                    style={styles.bodyScroll}
                    scrollBarPadding={12}
                    showsVerticalScrollIndicator
                    scrollBarFillParent={false}
                    keyboardShouldPersistTaps="handled"
                  >
                    <Text
                      style={[styles.title, { color: colors.text.primary }]}
                    >
                      {content('common.reportContent')}
                    </Text>
                    <Text
                      style={[
                        styles.subtitle,
                        { color: colors.text.secondary },
                      ]}
                    >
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
                      maxLength={INPUT_LIMITS.reportDetails}
                      onChangeText={setDetails}
                      multiline
                      placeholder={content('common.additionalDetailsOptional')}
                      placeholderTextColor={colors.text.tertiary}
                    />
                    <CharCount
                      length={details.length}
                      max={INPUT_LIMITS.reportDetails}
                    />
                    {enableModerationActions ? (
                      <ModerationOptions
                        removeAndResolve={removeAndResolve}
                        banDuration={banDuration}
                        onToggleRemove={() =>
                          setRemoveAndResolve((prev) => !prev)
                        }
                        onBanDuration={setBanDuration}
                      />
                    ) : null}
                  </KeyboardAwareScrollView>
                </View>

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
                        {
                          color: selectedReason ? '#fff' : colors.text.tertiary,
                        },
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
      </ModalKeyboardRoot>
    </Modal>
  );
}

export default ReportModal;
