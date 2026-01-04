import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useTheme } from "@src/context/ThemeContext";
import { getButtonStyle } from "@components/CustomModal/helpers";
import styles from "./styles";
import type { CustomModalProps, ModalButton } from "./types";

const CustomModal = ({
  visible,
  title,
  message,
  buttons = [{ text: "OK", style: "default" }],
  onClose,
  icon,
  iconColor,
}: CustomModalProps) => {
  const { colors } = useTheme();

  const handleButtonPress = (button: ModalButton) => {
    onClose();
    // Small delay to let modal close animation start
    setTimeout(() => {
      button.onPress?.();
    }, 100);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View
          style={[styles.overlay, { backgroundColor: "rgba(0, 0, 0, 0.6)" }]}
        >
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.modalContainer,
                {
                  backgroundColor: colors.background.secondary,
                  borderColor: colors.border.default,
                },
              ]}
            >
              {/* Icon */}
              {icon && (
                <View
                  style={[
                    styles.iconContainer,
                    {
                      backgroundColor:
                        (iconColor || colors.primary[500]) + "15",
                    },
                  ]}
                >
                  <Ionicons
                    name={icon}
                    size={32}
                    color={iconColor || colors.primary[500]}
                  />
                </View>
              )}

              {/* Title */}
              <Text style={[styles.title, { color: colors.text.primary }]}>
                {title}
              </Text>

              {/* Message */}
              {message && (
                <ScrollView
                  style={styles.messageScroll}
                  showsVerticalScrollIndicator={false}
                >
                  <Text
                    style={[styles.message, { color: colors.text.secondary }]}
                  >
                    {message}
                  </Text>
                </ScrollView>
              )}

              {/* Buttons */}
              <View style={styles.buttonContainer}>
                {buttons.map((button, index) => {
                  const buttonStyles = getButtonStyle(buttons, button, colors);
                  return (
                    <TouchableOpacity
                      key={index}
                      style={buttonStyles.container}
                      onPress={() => handleButtonPress(button)}
                      activeOpacity={0.8}
                    >
                      <Text style={buttonStyles.text}>{button.text}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CustomModal;
