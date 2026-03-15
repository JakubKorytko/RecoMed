import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Avatar from '@components/Avatar';
import ApiStatusView from '@components/ApiStatusView';
import Header from '@components/Header';
import { useModal } from '@src/context/ModalContext';
import Sizes from '@src/theme/sizes';
import Colors from '@src/theme/colors';
import Typography from '@src/theme/typography';
import { useDataBank } from '@src/context/DataBankContext';
import { APIStatus, callAPI } from '@api';
import { formatDateAndTime } from '@src/utils/formatters';
import type { APITypes } from '@api';

type URLParams = {
  id: string;
};

function ChatScreen() {
  const { id } = useLocalSearchParams<URLParams>();
  const router = useRouter();
  const { currentUser, currentUserStatus } = useDataBank();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content, contentGroup, locale } = useContent();

  const [conversation, setConversation] =
    useState<APITypes.Messages.Conversation | null>(null);
  const [messages, setMessages] = useState<APITypes.Messages.Message[]>([]);
  const [otherUser, setOtherUser] = useState<APITypes.User.User | null>(null);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [attachment, setAttachment] =
    useState<APITypes.Messages.MessageAttachment | null>(null);

  const handleAttachment = () => {
    const sendAttachment = contentGroup('chat.sendAttachment');
    showModal({
      title: sendAttachment.title,
      message: sendAttachment.message,
      icon: 'attach',
      buttons: [
        {
          text: sendAttachment.photo,
          onPress: () => {
            setAttachment({
              type: 'image',
              id: 1,
              url: 'https://example.com/image.jpg',
              name: 'medical_image.jpg',
            });
          },
        },
        {
          text: sendAttachment.document,
          onPress: () => {
            setAttachment({
              type: 'document',
              id: 2,
              url: 'https://example.com/document.pdf',
              name: 'patient_report.pdf',
            });
          },
        },
        {
          text: sendAttachment.caseReference,
          onPress: () => {
            setAttachment({
              type: 'caseReference',
              id: 3,
              url: 'https://example.com/case.pdf',
              name: 'Case: Complex Cardiac Arrhythmia',
            });
          },
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  const handleRemoveAttachment = () => {
    setAttachment(null);
  };

  const getAttachmentIcon = (
    type: APITypes.Messages.MessageAttachmentType,
  ): keyof typeof Ionicons.glyphMap => {
    switch (type) {
      case 'image':
        return 'image';
      case 'document':
        return 'document-text';
      case 'caseReference':
        return 'folder-open';
      default:
        return 'attach';
    }
  };

  const handleCall = () => {
    const call = contentGroup('chat.call');
    showModal({
      title: call.title,
      message: call.message(otherUser?.name || 'this physician'),
      icon: 'call',
      iconColor: colors.success,
      buttons: [
        { text: content('common.cancel'), style: 'cancel' },
        {
          text: call.voiceCall,
          onPress: () =>
            showModal({
              title: call.calling,
              message: call.connecting(otherUser?.name || ''),
              icon: 'call',
              iconColor: colors.success,
              buttons: [{ text: call.endCall, style: 'destructive' }],
            }),
        },
        {
          text: call.videoCall,
          primary: true,
          onPress: () =>
            showModal({
              title: call.videoCall,
              message: call.startingVideoCall(otherUser?.name || ''),
              icon: 'videocam',
              iconColor: colors.success,
              buttons: [{ text: call.endCall, style: 'destructive' }],
            }),
        },
      ],
    });
  };

  const handleMoreOptions = () => {
    const options = contentGroup('chat.options');
    const notificationsMuted = contentGroup('chat.notificationsMuted');
    const clearChat = contentGroup('chat.clearChat');
    showModal({
      title: options.title,
      message: options.message,
      icon: 'ellipsis-horizontal',
      buttons: [
        {
          text: options.viewProfile,
          onPress: () => router.push(`/physician/${otherUser?.id}`),
        },
        {
          text: options.muteNotifications,
          onPress: () =>
            showModal({
              title: notificationsMuted.title,
              message: notificationsMuted.message,
              icon: 'notifications-off',
              buttons: [{ text: content('common.ok'), primary: true }],
            }),
        },
        {
          text: options.clearChat,
          style: 'destructive',
          onPress: () =>
            showModal({
              title: clearChat.title,
              message: clearChat.message,
              icon: 'trash',
              iconColor: colors.error,
              buttons: [
                { text: content('common.cancel'), style: 'cancel' },
                {
                  text: clearChat.clear,
                  style: 'destructive',
                  onPress: () => setMessages([]),
                },
              ],
            }),
        },
        { text: content('common.cancel'), style: 'cancel' },
      ],
    });
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        // Handle new conversation
        if (id?.startsWith('new-')) {
          const userId = id.replace('new-', '');
          const { value: user } = await callAPI('user$getUserById', {
            userId,
          });
          setOtherUser(user);
          setMessages([]);
        } else if (id) {
          const { value: conv } = await callAPI(
            'messages$getConversationById',
            {
              conversationId: id,
            },
          );
          if (conv) {
            setConversation(conv);
            const other = conv.participants.find(
              (p) => p.id !== currentUser?.id,
            );
            setOtherUser(other || null);
            const { value: msgs } = await callAPI('messages$getMessages', {
              conversationId: id,
            });
            setMessages(msgs ?? []);
          }
        }
      } catch (error) {
        console.error('Error loading chat:', error);
      } finally {
        setLoading(false);
      }
    };
    void loadData();
  }, [id, currentUser?.id]);

  const handleSend = async () => {
    if ((!newMessage.trim() && !attachment) || sending || !currentUser) return;

    setSending(true);
    const messageContent = attachment
      ? `${newMessage.trim()}${newMessage.trim() ? '\n' : ''}[Attachment: ${attachment.name}]`
      : newMessage.trim();
    setNewMessage('');
    setAttachment(null);

    // Optimistically add message
    const tempId = -Date.now(); // Use negative ID for temp messages
    const tempMessage: APITypes.Messages.Message = {
      id: tempId,
      senderId: currentUser?.id ?? 0,
      content: messageContent,
      status: 'sent',
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempMessage]);

    try {
      const conversationId =
        conversation?.id || (otherUser?.id ? Number(otherUser.id) : 0);
      const { value: sentMessage } = await callAPI('messages$sendMessage', {
        params: {
          conversationId: conversationId.toString(),
        },
        body: {
          content: messageContent,
        },
      });

      // Replace temp message with actual message
      setMessages((prev) =>
        prev.map((m) => (m.id === tempId && sentMessage ? sentMessage : m)),
      );
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const shouldShowDate = (
    currentMsg: APITypes.Messages.Message,
    prevMsg?: APITypes.Messages.Message,
  ) => {
    if (!prevMsg) return true;
    const currentDate = new Date(currentMsg.createdAt).toDateString();
    const prevDate = new Date(prevMsg.createdAt).toDateString();
    return currentDate !== prevDate;
  };

  let conversationStatus = currentUserStatus;
  if (currentUser) {
    conversationStatus = loading ? APIStatus.loading : APIStatus.success;
  }

  const renderMessage = ({
    item,
    index,
  }: {
    item: APITypes.Messages.Message;
    index: number;
  }) => {
    const isOwn = item.senderId === currentUser?.id;
    const prevMessage = index > 0 ? messages[index - 1] : undefined;
    const showDate = shouldShowDate(item, prevMessage);

    return (
      <>
        {showDate && (
          <View style={styles.dateContainer}>
            <Text
              style={[
                styles.dateText,
                {
                  color: colors.text.tertiary,
                  backgroundColor: colors.background.secondary,
                },
              ]}
            >
              {formatDateAndTime(item.createdAt, 'createdAtDate', locale)}
            </Text>
          </View>
        )}
        <View
          style={[
            styles.messageContainer,
            isOwn ? styles.ownMessageContainer : styles.otherMessageContainer,
          ]}
        >
          {!isOwn && (
            <Avatar
              name={otherUser?.name || ''}
              uri={otherUser?.avatar}
              size="sm"
            />
          )}
          <View
            style={[
              styles.messageBubble,
              isOwn
                ? [
                    styles.ownMessageBubble,
                    { backgroundColor: colors.primary[600] },
                  ]
                : [
                    styles.otherMessageBubble,
                    { backgroundColor: colors.background.secondary },
                  ],
            ]}
          >
            <Text
              style={[
                styles.messageText,
                isOwn ? { color: '#FFFFFF' } : { color: colors.text.primary },
              ]}
            >
              {item.content}
            </Text>
            <View style={styles.messageFooter}>
              <Text
                style={[
                  styles.messageTime,
                  isOwn
                    ? { color: 'rgba(255,255,255,0.7)' }
                    : { color: colors.text.tertiary },
                ]}
              >
                {formatDateAndTime(item.createdAt, 'time', locale)}
              </Text>
              {isOwn &&
                (() => {
                  let iconName: 'checkmark-done' | 'checkmark';
                  if (item.status === 'read' || item.status === 'delivered') {
                    iconName = 'checkmark-done';
                  } else {
                    iconName = 'checkmark';
                  }
                  const iconColor =
                    item.status === 'read'
                      ? 'rgba(255,255,255,0.9)'
                      : 'rgba(255,255,255,0.6)';
                  return (
                    <Ionicons
                      name={iconName}
                      size={14}
                      color={iconColor}
                      style={styles.statusIcon}
                    />
                  );
                })()}
            </View>
          </View>
        </View>
      </>
    );
  };

  if (!otherUser && !loading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title={content('chat.title')}
          showBack
          onBack={() => router.back()}
        />
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle-outline"
            size={64}
            color={colors.neutral[500]}
          />
          <Text style={[styles.errorText, { color: colors.text.secondary }]}>
            {content('chat.conversationNotFound')}
          </Text>
        </View>
      </View>
    );
  }

  if (!otherUser) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <Header
          title={content('chat.title')}
          showBack
          onBack={() => router.back()}
        />
        <ApiStatusView
          status={APIStatus.loading}
          loadingMessage={content('chat.loadingConversation')}
        />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Custom Header */}
      <View
        style={[
          styles.headerContainer,
          {
            paddingTop: insets.top,
            backgroundColor: colors.background.secondary,
            borderBottomColor: colors.border.default,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerProfile}
          onPress={() => router.push(`/physician/${otherUser.id}`)}
        >
          <Avatar
            name={otherUser.name}
            uri={otherUser.avatar}
            size="md"
            isOnline={otherUser.isOnline}
            showStatus
          />
          <View style={styles.headerInfo}>
            <Text style={[styles.headerName, { color: colors.text.primary }]}>
              {otherUser.name}
            </Text>
            <Text
              style={[
                styles.headerStatus,
                {
                  color: otherUser.isOnline
                    ? colors.success
                    : colors.text.secondary,
                },
              ]}
            >
              {otherUser.isOnline
                ? content('chat.online')
                : content('chat.offline')}
            </Text>
          </View>
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerAction} onPress={handleCall}>
            <Ionicons
              name="call-outline"
              size={22}
              color={colors.text.primary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerAction}
            onPress={handleMoreOptions}
          >
            <Ionicons
              name="ellipsis-vertical"
              size={22}
              color={colors.text.primary}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <ApiStatusView
        status={conversationStatus}
        loadingMessage={content('chat.loadingConversation')}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Avatar name={otherUser.name} uri={otherUser.avatar} size="xl" />
              <Text style={[styles.emptyTitle, { color: colors.text.primary }]}>
                {otherUser.name}
              </Text>
              <Text
                style={[styles.emptySubtitle, { color: colors.text.secondary }]}
              >
                {otherUser.specialization.charAt(0).toUpperCase() +
                  otherUser.specialization.slice(1)}{' '}
                at {otherUser.hospital}
              </Text>
              <Text style={[styles.emptyHint, { color: colors.text.tertiary }]}>
                {content('chat.startConversation')}
              </Text>
            </View>
          }
        />
      </ApiStatusView>

      {/* Attachment Preview */}
      {attachment && (
        <View
          style={[
            styles.attachmentPreview,
            {
              backgroundColor: colors.background.secondary,
              borderTopColor: colors.border.default,
            },
          ]}
        >
          <View
            style={[
              styles.attachmentChip,
              { backgroundColor: colors.primary[500] + '15' },
            ]}
          >
            <Ionicons
              name={getAttachmentIcon(attachment.type)}
              size={16}
              color={colors.primary[500]}
            />
            <Text
              style={[styles.attachmentName, { color: colors.primary[500] }]}
              numberOfLines={1}
            >
              {attachment.name}
            </Text>
            <TouchableOpacity
              onPress={handleRemoveAttachment}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={colors.neutral[400]}
              />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Input */}
      <View
        style={[
          styles.inputContainer,
          {
            paddingBottom: insets.bottom + Sizes.spacing.sm,
            backgroundColor: colors.background.secondary,
            borderTopColor: attachment ? 'transparent' : colors.border.default,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.attachButton}
          onPress={handleAttachment}
        >
          <Ionicons
            name="attach"
            size={24}
            color={attachment ? colors.primary[500] : colors.neutral[400]}
          />
        </TouchableOpacity>
        <TextInput
          style={[
            styles.input,
            {
              color: colors.text.primary,
              backgroundColor: colors.background.tertiary,
            },
          ]}
          placeholder={
            attachment
              ? content('chat.addMessage')
              : content('chat.typeMessage')
          }
          placeholderTextColor={colors.text.tertiary}
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
          maxLength={1000}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: colors.primary[500] },
            !newMessage.trim() &&
              !attachment && { backgroundColor: colors.background.tertiary },
          ]}
          onPress={() => {
            void handleSend();
          }}
          disabled={(!newMessage.trim() && !attachment) || sending}
        >
          <Ionicons
            name="send"
            size={20}
            color={
              newMessage.trim() || attachment ? '#FFFFFF' : colors.neutral[500]
            }
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  backButton: {
    padding: Sizes.spacing.xs,
    marginRight: Sizes.spacing.xs,
  },
  headerProfile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerInfo: {
    marginLeft: Sizes.spacing.sm,
  },
  headerName: {
    ...Typography.title.md,
    color: Colors.text.primary,
  },
  headerStatus: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Sizes.spacing.sm,
  },
  headerAction: {
    padding: Sizes.spacing.xs,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...Typography.title.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.md,
  },
  messagesList: {
    padding: Sizes.spacing.md,
    flexGrow: 1,
  },
  dateContainer: {
    alignItems: 'center',
    marginVertical: Sizes.spacing.md,
  },
  dateText: {
    ...Typography.label.sm,
    color: Colors.text.tertiary,
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.full,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: Sizes.spacing.sm,
    maxWidth: '80%',
  },
  ownMessageContainer: {
    alignSelf: 'flex-end',
  },
  otherMessageContainer: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.lg,
    maxWidth: '100%',
  },
  ownMessageBubble: {
    backgroundColor: Colors.primary[600],
    borderBottomRightRadius: Sizes.borderRadius.sm,
  },
  otherMessageBubble: {
    backgroundColor: Colors.background.secondary,
    borderBottomLeftRadius: Sizes.borderRadius.sm,
    marginLeft: Sizes.spacing.sm,
  },
  messageText: {
    ...Typography.body.md,
    lineHeight: 20,
  },
  ownMessageText: {
    color: Colors.text.primary,
  },
  otherMessageText: {
    color: Colors.text.primary,
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  messageTime: {
    ...Typography.body.sm,
    fontSize: 10,
  },
  ownMessageTime: {
    color: Colors.primary[200],
  },
  otherMessageTime: {
    color: Colors.text.tertiary,
  },
  statusIcon: {
    marginLeft: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Sizes.spacing.xxxl,
  },
  emptyTitle: {
    ...Typography.headline.md,
    color: Colors.text.primary,
    marginTop: Sizes.spacing.lg,
  },
  emptySubtitle: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.xs,
  },
  emptyHint: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
    marginTop: Sizes.spacing.lg,
  },
  attachmentPreview: {
    paddingHorizontal: Sizes.spacing.md,
    paddingTop: Sizes.spacing.sm,
    backgroundColor: Colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.default,
  },
  attachmentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.sm,
    paddingVertical: Sizes.spacing.xs,
    borderRadius: Sizes.borderRadius.md,
    maxWidth: '80%',
  },
  attachmentName: {
    ...Typography.label.sm,
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Sizes.spacing.md,
    backgroundColor: Colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.default,
  },
  attachButton: {
    padding: Sizes.spacing.sm,
    marginRight: Sizes.spacing.xs,
  },
  input: {
    flex: 1,
    ...Typography.body.md,
    color: Colors.text.primary,
    backgroundColor: Colors.background.tertiary,
    borderRadius: Sizes.borderRadius.lg,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    maxHeight: 100,
    marginRight: Sizes.spacing.sm,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatScreen;
