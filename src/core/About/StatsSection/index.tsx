import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

function StatsSection() {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const stats = contentGroup('about.stats');

  const statItems = [
    { value: '2,847+', label: stats.physicians },
    { value: '12,453', label: stats.casesShared },
    { value: '50+', label: stats.countries },
  ];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      {statItems.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <View
              style={[
                styles.divider,
                { backgroundColor: colors.border.default },
              ]}
            />
          )}
          <View style={styles.item}>
            <Text style={[styles.value, { color: colors.primary[500] }]}>
              {item.value}
            </Text>
            <Text style={[styles.label, { color: colors.text.tertiary }]}>
              {item.label}
            </Text>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
}

export default StatsSection;
