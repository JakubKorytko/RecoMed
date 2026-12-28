import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import ApiStatusView from '@components/ApiStatusView';
import Avatar from '@components/Avatar';
import Interactive from '@components/Interactive';
import ScrollView from '@components/ScrollView';
import SearchBar from '@components/SearchBar';
import useSpecialty from '@src/utils/useSpecialty';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { useAPI } from '@api';
import styles from './styles';
import type { PhysicianPickerModalProps, PhysicianPickerProps } from './types';

// Single choice confirms on tap; multiple choice collects a set and confirms with Save.
function PhysicianPicker({
  title,
  multiple = false,
  selectedIds,
  excludedIds,
  onConfirm,
  onClose,
}: PhysicianPickerProps) {
  const { specialtyLabel } = useSpecialty();
  const { colors } = useTheme();
  const { content } = useContent();
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState(selectedIds);
  const { value, status, refresh } = useAPI('user$getAllPhysicians');

  const needle = query.trim().toLowerCase();
  const physicians = (value ?? []).filter(
    (physician) =>
      !excludedIds.includes(physician.id) &&
      [
        physician.name,
        physician.specialization,
        specialtyLabel(physician.specialization),
        physician.hospital,
      ].some((text) => text.toLowerCase().includes(needle)),
  );

  const toggle = (id: number) => {
    if (!multiple) {
      onConfirm([id]);
      return;
    }
    setPicked((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <View style={styles.overlay}>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClose}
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
          {title}
        </Text>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={content('cases.participants.search')}
        />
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
          >
            {physicians.length === 0 ? (
              <Text style={[styles.meta, { color: colors.text.secondary }]}>
                {content('cases.participants.noMatch')}
              </Text>
            ) : null}
            {physicians.map((physician) => (
              <Interactive
                key={physician.id}
                style={styles.row}
                hoverStyle={{ backgroundColor: colors.background.primary }}
                onPress={() => toggle(physician.id)}
              >
                <Avatar
                  uri={physician.avatar}
                  name={physician.name}
                  size="sm"
                />
                <View style={styles.rowText}>
                  <Text style={[styles.name, { color: colors.text.primary }]}>
                    {physician.name}
                  </Text>
                  <Text style={[styles.meta, { color: colors.text.secondary }]}>
                    {[
                      specialtyLabel(physician.specialization),
                      physician.hospital,
                    ]
                      .filter(Boolean)
                      .join(' - ')}
                  </Text>
                </View>
                {picked.includes(physician.id) ? (
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={colors.primary[500]}
                  />
                ) : null}
              </Interactive>
            ))}
          </ScrollView>
        </ApiStatusView>
        <View style={styles.actions}>
          <Interactive style={styles.action} onPress={onClose}>
            <Text style={[styles.actionText, { color: colors.text.secondary }]}>
              {content('common.cancel')}
            </Text>
          </Interactive>
          {multiple ? (
            <Interactive
              style={styles.action}
              onPress={() => onConfirm(picked)}
            >
              <Text style={[styles.actionText, { color: colors.primary[500] }]}>
                {content('cases.participants.save')}
              </Text>
            </Interactive>
          ) : null}
        </View>
      </View>
    </View>
  );
}

// The Modal stays mounted: on web, unmounting a visible one leaves the next one blank.
function PhysicianPickerModal({
  visible,
  ...props
}: PhysicianPickerModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={props.onClose}
    >
      {visible ? <PhysicianPicker {...props} /> : null}
    </Modal>
  );
}

export default PhysicianPickerModal;
