import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

function Footer() {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const footer = contentGroup('about.footer');

  return (
    <View style={styles.container}>
      <Text style={[styles.madeWith, { color: colors.text.secondary }]}>
        {footer.madeWith}
      </Text>
      <Text style={[styles.copyright, { color: colors.text.tertiary }]}>
        {footer.copyright}
      </Text>
    </View>
  );
}

export default Footer;
