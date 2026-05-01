import React, { useMemo, useState } from 'react';
import {
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

type ReportModalProps = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (reason: string, details: string) => Promise<void>;
};

function ReportModal({ visible, onClose, onSubmit }: ReportModalProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [selectedReason, setSelectedReason] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const reasons = useMemo(
    () => [
      content('common.reportReasons.spam'),
      content('common.reportReasons.harassment'),
      content('common.reportReasons.misinformation'),
      content('common.reportReasons.privacy'),
      content('common.reportReasons.other'),
    ],
    [content],
  );

  const reset = () => {
    setSelectedReason('');
    setDetails('');
    setSubmitting(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async () => {
    if (!selectedReason || submitting) return;
    setSubmitting(true);
    await onSubmit(selectedReason, details.trim());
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
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.container,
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
                            ? colors.primary[500] + '15'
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
