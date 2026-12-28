import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, Text, TouchableWithoutFeedback, View } from 'react-native';
import Interactive from '@components/Interactive';
import Switch from '@components/Switch';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { getButtonStyle } from '@components/CustomModal/helpers';
import useOnChange from '@src/hooks/useOnChange';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { CustomModalProps, ModalButton, SwitchesState } from './types';

const CustomModal = ({
  visible,
  title,
  message,
  buttons,
  onClose,
  icon,
  iconColor,
  switches,
  showVerticalScroll = false,
  scrollViewStyles,
}: CustomModalProps) => {
  const { colors } = useTheme();
  const { content } = useContent();
  const resolvedButtons = buttons ?? [
    { text: content('common.ok'), style: 'default' },
  ];
  const createSwitchKey = (index: number) => `switch-${index}`;

  const handleButtonPress = (button: ModalButton) => {
    onClose();
    // Small delay to let modal close animation start
    setTimeout(() => {
      button.onPress?.();
    }, 100);
  };

  const [switchesState, setSwitchesState] = useState<SwitchesState>({});

  useOnChange([visible, switches], () => {
    if (!visible || !switches?.length) {
      return;
    }
    setSwitchesState(
      switches.reduce((acc, switchItem, index) => {
        acc[createSwitchKey(index)] = switchItem.initialValue;
        return acc;
      }, {} as SwitchesState),
    );
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View
          style={[
            styles.overlay,
            { backgroundColor: 'rgba(0, 0, 0, 0.6)' },
            !message && styles.menu,
          ]}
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
                      backgroundColor: withAlpha(
                        iconColor || colors.primary[500],
                        'soft',
                      ),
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
              <Text
                style={[
                  styles.title,
                  !message && styles.titleOnly,
                  { color: colors.text.primary },
                ]}
              >
                {title}
              </Text>

              {/* Message */}
              {message && (
                <ScrollView
                  style={[styles.messageScroll, scrollViewStyles]}
                  showsVerticalScrollIndicator={showVerticalScroll}
                >
                  <Text
                    style={[styles.message, { color: colors.text.secondary }]}
                  >
                    {message}
                  </Text>
                </ScrollView>
              )}

              {/* Switches */}
              {switches &&
                switches.map((switchItem, index) => (
                  <View
                    key={`switch-${index}`}
                    style={[
                      styles.row,
                      { borderBottomColor: colors.border.default },
                    ]}
                  >
                    <View style={styles.textBlock}>
                      <Text
                        style={[styles.label, { color: colors.text.primary }]}
                      >
                        {switchItem.label}
                      </Text>
                      <Text
                        style={[
                          styles.description,
                          { color: colors.text.secondary },
                        ]}
                      >
                        {switchItem.label}
                      </Text>
                    </View>
                    <Switch
                      value={switchesState[createSwitchKey(index)]}
                      onValueChange={() => {
                        const key = createSwitchKey(index);
                        switchItem.onSwitch?.(!switchesState[key]);
                        setSwitchesState((prevState) => ({
                          ...prevState,
                          [key]: !prevState[key],
                        }));
                      }}
                      trackColor={{
                        false: colors.neutral[400],
                        true: colors.primary[500],
                      }}
                      thumbColor={switchItem.thumbColor}
                    />
                  </View>
                ))}

              {/* Buttons */}
              <View style={styles.buttonContainer}>
                {resolvedButtons.map((button, index) => {
                  const buttonStyles = getButtonStyle(
                    resolvedButtons,
                    button,
                    colors,
                  );
                  return (
                    <Interactive
                      key={index}
                      style={buttonStyles.container}
                      hoverStyle={buttonStyles.hover}
                      onPress={() => handleButtonPress(button)}
                    >
                      <Text style={buttonStyles.text}>{button.text}</Text>
                    </Interactive>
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
