import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import useSpecialty from '@src/utils/useSpecialty';
import ScrollView from '@components/ScrollView';
import FormKeyboardRoot from '@components/KeyboardAvoidingView/FormKeyboardRoot';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { useDataBank } from '@src/context/DataBankContext';
import styles from './styles';
import type { NewMessageModalProps } from './types';

function NewMessageModal({
  visible,
  physicians,
  onClose,
  onSelectPhysician,
}: NewMessageModalProps) {
  const { specialtyLabel, specialtyLine } = useSpecialty();
  const { colors } = useTheme();
  const { content } = useContent();
  const { currentUser } = useDataBank();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPhysicians = physicians.filter((p) => {
    if (p.id === currentUser?.id) return false;
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(query) ||
      p.specialization.toLowerCase().includes(query) ||
      specialtyLabel(p.specialization).toLowerCase().includes(query) ||
      p.hospital.toLowerCase().includes(query)
    );
  });

  const handleClose = () => {
    setSearchQuery('');
    onClose();
  };

  const handleSelect = (physician: (typeof physicians)[number]) => {
    setSearchQuery('');
    onSelectPhysician(physician);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      {/* The modal is its own window, so it needs its own room for the keyboard. */}
      <FormKeyboardRoot style={styles.keyboardRoot}>
        <TouchableWithoutFeedback onPress={handleClose}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback>
              <View
                style={[
                  styles.modal,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <View style={styles.header}>
                  <Text style={[styles.title, { color: colors.text.primary }]}>
                    {content('chat.messages.newMessage')}
                  </Text>
                  <TouchableOpacity onPress={handleClose}>
                    <Ionicons
                      name="close"
                      size={24}
                      color={colors.text.secondary}
                    />
                  </TouchableOpacity>
                </View>

                {/* Search */}
                <View
                  style={[
                    styles.searchContainer,
                    {
                      backgroundColor: colors.background.tertiary,
                      borderColor: colors.border.default,
                    },
                  ]}
                >
                  <Ionicons
                    name="search"
                    size={20}
                    color={colors.neutral[400]}
                  />
                  <TextInput
                    style={[styles.searchInput, { color: colors.text.primary }]}
                    placeholder={content('chat.messages.searchPhysicians')}
                    placeholderTextColor={colors.text.tertiary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    autoFocus
                  />
                  {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                      <Ionicons
                        name="close-circle"
                        size={20}
                        color={colors.neutral[400]}
                      />
                    </TouchableOpacity>
                  )}
                </View>

                {/* Physicians List */}
                <ScrollView
                  scrollBarFillParent={false}
                  showsVerticalScrollIndicator
                  keyboardShouldPersistTaps="handled"
                  style={styles.list}
                  scrollBarPadding={8}
                >
                  {filteredPhysicians.length === 0 ? (
                    <View style={styles.emptyState}>
                      <Ionicons
                        name="search"
                        size={40}
                        color={colors.neutral[500]}
                      />
                      <Text
                        style={[
                          styles.emptyText,
                          { color: colors.text.tertiary },
                        ]}
                      >
                        {content('chat.messages.noPhysiciansFound')}
                      </Text>
                    </View>
                  ) : (
                    filteredPhysicians.map((physician) => (
                      <TouchableOpacity
                        key={physician.id}
                        style={[
                          styles.physicianItem,
                          { borderBottomColor: colors.border.default },
                        ]}
                        onPress={() => handleSelect(physician)}
                      >
                        <Avatar
                          name={physician.name}
                          uri={physician.avatar}
                          size="md"
                          isOnline={physician.isOnline}
                          showStatus
                        />
                        <View style={styles.physicianInfo}>
                          <Text
                            style={[
                              styles.physicianName,
                              { color: colors.text.primary },
                            ]}
                          >
                            {physician.name}
                          </Text>
                          <Text
                            style={[
                              styles.physicianRole,
                              { color: colors.text.secondary },
                            ]}
                          >
                            {specialtyLine(
                              physician.specialization,
                              physician.hospital,
                            )}
                          </Text>
                        </View>
                        <Ionicons
                          name="chevron-forward"
                          size={20}
                          color={colors.neutral[500]}
                        />
                      </TouchableOpacity>
                    ))
                  )}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </FormKeyboardRoot>
    </Modal>
  );
}

export default NewMessageModal;
