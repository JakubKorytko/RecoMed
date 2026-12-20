import React, { useState } from 'react';
import { Text, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import Button from '@components/Button';
import Card from '@components/Card';
import FormField from '@components/FormField';
import { APIStatus, callAPI, useAPI } from '@api';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';

function VerificationRequests({
  isWideLayout = false,
}: {
  isWideLayout?: boolean;
}) {
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    value: requests,
    status,
    refresh,
  } = useAPI('user$getVerificationRequests', { placeholder: [] });
  const [reasons, setReasons] = useState<Record<number, string>>({});
  const [busyId, setBusyId] = useState<number | null>(null);

  const review = async (userId: number, decision: 'approve' | 'reject') => {
    if (busyId !== null) return;
    setBusyId(userId);
    const result = await callAPI('user$reviewVerification', {
      params: { userId: userId.toString() },
      body: { decision, reason: (reasons[userId] ?? '').trim() },
    });
    setBusyId(null);
    if (result.status === APIStatus.success) {
      await refresh();
    }
  };

  return (
    <>
      <Text
        style={[
          styles.sectionTitle,
          isWideLayout ? styles.sectionTitleWide : null,
          { color: colors.text.primary },
        ]}
      >
        {content('verification.moderation.title')}
      </Text>
      <ApiStatusView
        status={status}
        placeholderItemStyle={{ minHeight: 120, borderRadius: 18 }}
      >
        {requests.length === 0 ? (
          <Card>
            <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
              {content('verification.moderation.empty')}
            </Text>
          </Card>
        ) : (
          requests.map((request) => {
            const reason = reasons[request.userId] ?? '';
            const isBusy = busyId === request.userId;
            return (
              <Card key={request.userId} style={styles.card}>
                <Text
                  style={[styles.cardTitle, { color: colors.text.primary }]}
                >
                  {request.name}
                </Text>
                {[
                  content(
                    'verification.moderation.institution',
                    request.institution,
                  ),
                  content(
                    'verification.moderation.credentials',
                    request.credentials,
                  ),
                  content(
                    'verification.moderation.license',
                    request.licenseNumber,
                  ),
                  request.note
                    ? content('verification.moderation.note', request.note)
                    : null,
                ].map((line) =>
                  line ? (
                    <Text
                      key={line}
                      style={[styles.fact, { color: colors.text.secondary }]}
                    >
                      {line}
                    </Text>
                  ) : null,
                )}
                <FormField
                  label={content('verification.moderation.reason')}
                  value={reason}
                  onChangeText={(text) =>
                    setReasons((prev) => ({ ...prev, [request.userId]: text }))
                  }
                  maxLength={500}
                />
                <View style={styles.actionRow}>
                  <Button
                    title={content('verification.moderation.approve')}
                    onPress={() => {
                      void review(request.userId, 'approve');
                    }}
                    disabled={isBusy}
                    loading={isBusy}
                  />
                  <Button
                    title={content('verification.moderation.reject')}
                    variant="outline"
                    style={{
                      borderColor: colors.error,
                      backgroundColor: withAlpha(colors.error, 'subtle'),
                    }}
                    textStyle={{ color: colors.error }}
                    onPress={() => {
                      void review(request.userId, 'reject');
                    }}
                    disabled={!reason.trim() || isBusy}
                  />
                </View>
              </Card>
            );
          })
        )}
      </ApiStatusView>
    </>
  );
}

export default VerificationRequests;
