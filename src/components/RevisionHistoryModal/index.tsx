import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { RevisionHistoryModalProps } from '@components/RevisionHistoryModal/types';

function RevisionHistoryModal({
  visible,
  title,
  entries,
  onClose,
}: RevisionHistoryModalProps) {
  const { colors } = useTheme();
  const { locale, content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        style={[styles.overlay, isWide ? styles.overlayWide : null]}
        pointerEvents="box-none"
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
        />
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
            {title}
          </Text>
          <ScrollView
            style={styles.scroll}
            scrollBarFillParent={false}
            scrollBarPadding={16}
            showsVerticalScrollIndicator
          >
            {entries.length > 0 ? (
              entries.map((entry) => (
                <View
                  key={entry.id}
                  style={[styles.card, { borderColor: colors.border.default }]}
                >
                  <Text style={[styles.meta, { color: colors.text.secondary }]}>
                    {entry.editor?.name ?? content('common.unknown')} •{' '}
                    {formatDateAndTime(entry.createdAt, 'date', locale)}
                  </Text>
                  <Text style={[styles.label, { color: colors.text.primary }]}>
                    {entry.beforeLabel}
                  </Text>
                  <Text
                    style={[styles.value, { color: colors.text.secondary }]}
                  >
                    {entry.beforeValue || '—'}
                  </Text>
                  <Text style={[styles.label, { color: colors.text.primary }]}>
                    {entry.afterLabel}
                  </Text>
                  <Text
                    style={[styles.value, { color: colors.text.secondary }]}
                  >
                    {entry.afterValue || '—'}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={[styles.meta, { color: colors.text.secondary }]}>
                {content('moderation.noHistoryYet')}
              </Text>
            )}
          </ScrollView>
          <View style={styles.actions}>
            <TouchableOpacity
              style={[
                styles.actionButton,
                { backgroundColor: colors.primary[500] },
              ]}
              onPress={onClose}
            >
              <Text style={[styles.actionText, { color: '#fff' }]}>
                {content('common.close')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default RevisionHistoryModal;
