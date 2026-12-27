import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import Interactive from '@components/Interactive';
import ScrollView from '@components/ScrollView';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import useEndReached from '@src/hooks/useEndReached';
import { callAPI, usePagedList } from '@api';
import buttonStyles from '#app/Cases/CaseManagementPanels/ExportCaseButton/styles';
import styles from './styles';
import type { APITypes } from '@api';

function AuditLog({ caseId }: { caseId: string }) {
  const { colors } = useTheme();
  const { content, contentGroup, locale } = useContent();
  const { items, status, loadMore, refresh } =
    usePagedList<APITypes.Cases.AuditEvent>(
      'cases$getAuditEvents',
      caseId,
      (page) => callAPI('cases$getAuditEvents', { caseId, page }),
    );
  const endReached = useEndReached(() => {
    void loadMore();
  });
  const eventLabels: Record<string, string> =
    contentGroup('cases.audit.events');
  const statusLabels: Record<string, string> = contentGroup('cases.status');

  return (
    <ApiStatusView
      status={status}
      onRetry={() => {
        void refresh();
      }}
    >
      <ScrollView
        style={styles.list}
        showsVerticalScrollIndicator
        scrollBarFillParent={false}
        {...endReached}
      >
        {items.map((event) => {
          const toState =
            typeof event.details.toState === 'string'
              ? event.details.toState
              : '';
          return (
            <View
              key={event.id}
              style={[styles.row, { borderBottomColor: colors.border.default }]}
            >
              <Text style={[styles.event, { color: colors.text.primary }]}>
                {eventLabels[event.eventType] ?? event.eventType}
                {event.eventType === 'case.state_change' && toState
                  ? `: ${statusLabels[toState] ?? toState}`
                  : ''}
              </Text>
              <Text style={[styles.meta, { color: colors.text.secondary }]}>
                {`${event.actor?.name ?? content('cases.audit.system')} - ${formatDateAndTime(event.createdAt, 'date', locale)}`}
              </Text>
            </View>
          );
        })}
        {items.length === 0 ? (
          <Text style={[styles.meta, { color: colors.text.secondary }]}>
            {content('cases.audit.empty')}
          </Text>
        ) : null}
      </ScrollView>
    </ApiStatusView>
  );
}

function AuditLogButton({ caseId }: { caseId: string }) {
  const { colors } = useTheme();
  const { content } = useContent();
  const [visible, setVisible] = useState(false);
  const close = () => setVisible(false);

  return (
    <View style={buttonStyles.transitionsContainer}>
      <Interactive
        style={[
          buttonStyles.exportButton,
          { borderColor: colors.primary[500] },
        ]}
        onPress={() => setVisible(true)}
      >
        <Text
          style={[
            buttonStyles.exportButtonText,
            { color: colors.primary[500] },
          ]}
        >
          {content('cases.audit.open')}
        </Text>
      </Interactive>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        {visible ? (
          <View style={styles.overlay}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={close}
              accessibilityRole="button"
            />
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
                {content('cases.audit.open')}
              </Text>
              <AuditLog caseId={caseId} />
              <Interactive style={styles.close} onPress={close}>
                <Text
                  style={[styles.closeText, { color: colors.primary[500] }]}
                >
                  {content('common.close')}
                </Text>
              </Interactive>
            </View>
          </View>
        ) : null}
      </Modal>
    </View>
  );
}

export default AuditLogButton;
