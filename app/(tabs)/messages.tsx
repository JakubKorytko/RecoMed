import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Avatar from "@components/Avatar";
import ConversationItem from "@components/ConversationItem";
import EmptyState from "@components/EmptyState";
import Header from "@components/Header";
import LoadingSpinner from "@components/LoadingSpinner";
import SearchBar from "@components/SearchBar";
import { useTheme } from "@src/context/ThemeContext";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useModal } from "@src/context/ModalContext";
import { useDataBank } from "@src/context/DataBankContext";
import { callAPI, useAPI } from "@api";
import type { User } from "@src/types/user";
import type { Conversation } from "@src/types/message";

const getFilteredConversations = ({
  currentUser,
  searchQuery,
  activeFilter,
  conversations,
}: {
  currentUser: User;
  conversations: Conversation[];
  searchQuery: string;
  activeFilter: "all" | "unread" | "archived";
}) =>
  conversations.filter((conv) => {
    const otherParticipant = conv.participants.find(
      (p) => p.id !== currentUser.id,
    );
    if (!otherParticipant) return false;

    // Apply filter
    if (activeFilter === "unread" && conv.unreadCount === 0) return false;
    // 'archived' filter would need additional state, for now we'll just show all in that case

    // Apply search
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      otherParticipant.name.toLowerCase().includes(query) ||
      conv.lastMessage.content.toLowerCase().includes(query)
    );
  });

function MessagesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const [conversations, refetchConversations] = useAPI(
    "messages$getConversations",
  );
  const [physicians, refetchPhysicians] = useAPI("user$getAllPhysicians");
  const { currentUser } = useDataBank();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<
    "all" | "unread" | "archived"
  >("all");
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);
  const [physicianSearchQuery, setPhysicianSearchQuery] = useState("");

  const handleNewMessage = () => {
    setPhysicianSearchQuery("");
    setNewMessageModalVisible(true);
  };

  const handleSelectPhysician = (physician: User) => {
    setNewMessageModalVisible(false);
    router.push(`/chat/new-${physician.id}`);
  };

  const handleFilterChange = (filter: "all" | "unread" | "archived") => {
    setActiveFilter(filter);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchConversations();
    await refetchPhysicians();
    setRefreshing(false);
  };

  const handleConversationPress = (conversation: Conversation) => {
    router.push(`/chat/${conversation.id}`);
  };

  const handleNewConversation = async (physician: User) => {
    // In a real app, this would create or find existing conversation
    await callAPI("messages$startConversation", physician.id);
    router.push(`/chat/new-${physician.id}`);
  };

  if (!currentUser || !conversations || !physicians) {
    return <LoadingSpinner fullScreen message="Loading messages..." />;
  }

  const filteredPhysicians = physicians.filter((p) => {
    if (!physicianSearchQuery) return true;
    const query = physicianSearchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(query) ||
      p.specialization.toLowerCase().includes(query) ||
      p.hospital.toLowerCase().includes(query)
    );
  });

  const filteredConversations = getFilteredConversations({
    currentUser,
    conversations,
    searchQuery,
    activeFilter,
  });

  const unreadCount = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="Messages"
        subtitle={unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
        rightAction={{
          icon: "create-outline",
          onPress: handleNewMessage,
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              void onRefresh();
            }}
            tintColor={colors.primary[500]}
          />
        }
      >
        {/* Search */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search conversations..."
          />
        </View>

        {/* Online Physicians */}
        <View style={styles.onlineSection}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
            Online Now
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.onlineScroll}
          >
            {physicians
              .filter((p) => p.isOnline)
              .map((physician) => (
                <TouchableOpacity
                  key={physician.id}
                  style={styles.onlineItem}
                  onPress={() => {
                    void handleNewConversation(physician);
                  }}
                >
                  <Avatar
                    name={physician.name}
                    uri={physician.avatar}
                    size="lg"
                    isOnline
                    showStatus
                  />
                  <Text
                    style={[
                      styles.onlineName,
                      { color: colors.text.secondary },
                    ]}
                    numberOfLines={1}
                  >
                    {physician.name.split(" ")[1]}
                  </Text>
                </TouchableOpacity>
              ))}
          </ScrollView>
        </View>

        {/* Conversations */}
        <View style={styles.conversationsSection}>
          <View style={styles.conversationsHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
              Conversations
            </Text>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() =>
                showModal({
                  title: "Filter Conversations",
                  message: "Show which conversations?",
                  icon: "filter",
                  buttons: [
                    {
                      text: "All",
                      primary: activeFilter === "all",
                      onPress: () => handleFilterChange("all"),
                    },
                    {
                      text: "Unread",
                      primary: activeFilter === "unread",
                      onPress: () => handleFilterChange("unread"),
                    },
                    {
                      text: "Archived",
                      primary: activeFilter === "archived",
                      onPress: () => handleFilterChange("archived"),
                    },
                    { text: "Cancel", style: "cancel" },
                  ],
                })
              }
            >
              <Text
                style={[
                  styles.filterButtonText,
                  { color: colors.primary[500] },
                ]}
              >
                {activeFilter === "all"
                  ? "All"
                  : activeFilter === "unread"
                    ? "Unread"
                    : "Archived"}
              </Text>
              <Ionicons
                name="chevron-down"
                size={14}
                color={colors.primary[500]}
              />
            </TouchableOpacity>
          </View>

          {filteredConversations.length === 0 ? (
            <EmptyState
              icon="chatbubbles-outline"
              title="No conversations yet"
              description="Start a conversation with a colleague to collaborate on cases"
              actionLabel="Find Colleagues"
              onAction={() => router.push("/(tabs)/community")}
            />
          ) : (
            <View
              style={[
                styles.conversationsList,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              {filteredConversations.map((conversation) => (
                <ConversationItem
                  key={conversation.id}
                  conversation={conversation}
                  onPress={() => handleConversationPress(conversation)}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: colors.primary[500],
            shadowColor: colors.primary[500],
          },
        ]}
        onPress={handleNewMessage}
      >
        <Ionicons name="chatbubble-ellipses" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* New Message Modal */}
      <Modal
        visible={newMessageModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setNewMessageModalVisible(false)}
      >
        <TouchableWithoutFeedback
          onPress={() => setNewMessageModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View
                style={[
                  styles.newMessageModal,
                  { backgroundColor: colors.background.secondary },
                ]}
              >
                <View style={styles.modalHeader}>
                  <Text
                    style={[styles.modalTitle, { color: colors.text.primary }]}
                  >
                    New Message
                  </Text>
                  <TouchableOpacity
                    onPress={() => setNewMessageModalVisible(false)}
                  >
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
                    styles.modalSearchContainer,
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
                    style={[
                      styles.modalSearchInput,
                      { color: colors.text.primary },
                    ]}
                    placeholder="Search physicians..."
                    placeholderTextColor={colors.text.tertiary}
                    value={physicianSearchQuery}
                    onChangeText={setPhysicianSearchQuery}
                    autoFocus
                  />
                  {physicianSearchQuery.length > 0 && (
                    <TouchableOpacity
                      onPress={() => setPhysicianSearchQuery("")}
                    >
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
                  style={styles.modalList}
                  showsVerticalScrollIndicator={false}
                >
                  {filteredPhysicians.length === 0 ? (
                    <View style={styles.modalEmptyState}>
                      <Ionicons
                        name="search"
                        size={40}
                        color={colors.neutral[500]}
                      />
                      <Text
                        style={[
                          styles.modalEmptyText,
                          { color: colors.text.tertiary },
                        ]}
                      >
                        No physicians found
                      </Text>
                    </View>
                  ) : (
                    filteredPhysicians.map((physician) => (
                      <TouchableOpacity
                        key={physician.id}
                        style={[
                          styles.modalPhysicianItem,
                          { borderBottomColor: colors.border.default },
                        ]}
                        onPress={() => handleSelectPhysician(physician)}
                      >
                        <Avatar
                          name={physician.name}
                          uri={physician.avatar}
                          size="md"
                          isOnline={physician.isOnline}
                          showStatus
                        />
                        <View style={styles.modalPhysicianInfo}>
                          <Text
                            style={[
                              styles.modalPhysicianName,
                              { color: colors.text.primary },
                            ]}
                          >
                            {physician.name}
                          </Text>
                          <Text
                            style={[
                              styles.modalPhysicianRole,
                              { color: colors.text.secondary },
                            ]}
                          >
                            {physician.specialization.charAt(0).toUpperCase() +
                              physician.specialization.slice(1)}{" "}
                            • {physician.hospital}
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
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Sizes.spacing.xxxl,
  },
  searchContainer: {
    paddingHorizontal: Sizes.spacing.lg,
    paddingTop: Sizes.spacing.md,
    paddingBottom: Sizes.spacing.sm,
  },
  onlineSection: {
    marginBottom: Sizes.spacing.lg,
  },
  sectionTitle: {
    ...Typography.title.lg,
    color: Colors.text.primary,
    paddingHorizontal: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  onlineScroll: {
    paddingHorizontal: Sizes.spacing.lg,
    gap: Sizes.spacing.lg,
  },
  onlineItem: {
    alignItems: "center",
    width: 72,
  },
  onlineName: {
    ...Typography.body.sm,
    color: Colors.text.secondary,
    marginTop: Sizes.spacing.xs,
    textAlign: "center",
  },
  conversationsSection: {
    flex: 1,
  },
  conversationsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: Sizes.spacing.lg,
    marginBottom: Sizes.spacing.md,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
  },
  filterButtonText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
  conversationsList: {
    backgroundColor: Colors.background.secondary,
    borderRadius: Sizes.borderRadius.lg,
    marginHorizontal: Sizes.spacing.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.border.default,
  },
  fab: {
    position: "absolute",
    bottom: Sizes.spacing.xl,
    right: Sizes.spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: Sizes.spacing.lg,
  },
  newMessageModal: {
    width: "100%",
    maxWidth: 400,
    maxHeight: "80%",
    borderRadius: Sizes.borderRadius.xl,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Sizes.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  modalTitle: {
    ...Typography.title.lg,
  },
  modalSearchContainer: {
    flexDirection: "row",
    alignItems: "center",
    margin: Sizes.spacing.md,
    paddingHorizontal: Sizes.spacing.md,
    borderRadius: Sizes.borderRadius.lg,
    borderWidth: 1,
    gap: Sizes.spacing.sm,
  },
  modalSearchInput: {
    flex: 1,
    ...Typography.body.md,
    paddingVertical: Sizes.spacing.md,
  },
  modalList: {
    maxHeight: 400,
  },
  modalEmptyState: {
    alignItems: "center",
    padding: Sizes.spacing.xxl,
  },
  modalEmptyText: {
    ...Typography.body.md,
    marginTop: Sizes.spacing.md,
  },
  modalPhysicianItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Sizes.spacing.md,
    borderBottomWidth: 1,
  },
  modalPhysicianInfo: {
    flex: 1,
    marginLeft: Sizes.spacing.md,
  },
  modalPhysicianName: {
    ...Typography.label.lg,
  },
  modalPhysicianRole: {
    ...Typography.body.sm,
    marginTop: 2,
  },
});

export default MessagesScreen;
