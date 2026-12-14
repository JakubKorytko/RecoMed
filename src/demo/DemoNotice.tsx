import React, { useEffect, useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import Storage from '@src/Storage';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

function DemoNotice() {
  const { colors } = useTheme();
  const { content } = useContent();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    void Storage.getItem(Storage.keys.demoAccepted).then((accepted) => {
      setVisible(!accepted);
    });
  }, []);

  const accept = () => {
    setVisible(false);
    void Storage.setItem(Storage.keys.demoAccepted, 'yes');
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View
          style={[styles.dialog, { backgroundColor: colors.background.card }]}
        >
          <Text style={[styles.title, { color: colors.text.primary }]}>
            {content('demo.noticeTitle')}
          </Text>
          <Text style={[styles.text, { color: colors.text.secondary }]}>
            {content('demo.noticeBody')}
          </Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary[500] }]}
            onPress={accept}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>
              {content('demo.noticeAccept')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

export default DemoNotice;
