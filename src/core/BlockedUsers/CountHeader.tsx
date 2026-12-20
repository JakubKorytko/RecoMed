import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';

function CountHeader({ count }: { count: number }) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.wideHeader}>
      <Text style={[styles.wideTitle, { color: colors.text.primary }]}>
        {content('profile.menuItems.blockedUsers')}
      </Text>
      <View
        style={[
          styles.countBadge,
          { backgroundColor: withAlpha(colors.primary[500], 'subtle') },
        ]}
      >
        <Text style={[styles.countText, { color: colors.primary[500] }]}>
          {count}
        </Text>
      </View>
    </View>
  );
}

export default CountHeader;
