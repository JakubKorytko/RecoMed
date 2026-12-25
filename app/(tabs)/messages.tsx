import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import NewMessageModal from '#app/Community/NewMessageModal';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import MessagesWide from '#app/Messages/Wide';
import MessagesCompact from '#app/Messages/Compact';
import useMessagesScreen from '#app/Messages/useMessagesScreen';
import styles from '#app/Messages/styles';

function MessagesScreen() {
  const { colors } = useTheme();
  const { content } = useContent();
  const {
    isWide,
    headerTitle,
    headerSubtitle,
    layout,
    fabVisible,
    onFabPress,
    newMessageModalVisible,
    modalPhysicians,
    onCloseNewMessageModal,
    onSelectPhysicianFromModal,
  } = useMessagesScreen();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header title={headerTitle} subtitle={headerSubtitle} />

      {isWide ? <MessagesWide {...layout} /> : <MessagesCompact {...layout} />}

      {fabVisible ? (
        <TouchableOpacity
          style={[
            styles.fab,
            {
              backgroundColor: colors.primary[500],
              shadowColor: colors.primary[500],
            },
          ]}
          onPress={onFabPress}
          accessibilityLabel={content('chat.messages.newMessage')}
        >
          <Ionicons name="chatbubble-ellipses" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      ) : null}

      <NewMessageModal
        visible={newMessageModalVisible}
        physicians={modalPhysicians}
        onClose={onCloseNewMessageModal}
        onSelectPhysician={onSelectPhysicianFromModal}
      />
    </View>
  );
}

export default MessagesScreen;
