import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { shouldShowReputationSurfaces } from '@src/utils/featureFlags';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';

function SortOptions() {
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, sortBy, setSortBy } = usePhysiciansAll();
  const showExtendedProfile = shouldShowReputationSurfaces();
  const hover = { backgroundColor: colors.background.tertiary };

  return (
    <View style={[styles.container, isWide ? styles.containerWide : null]}>
      <Text style={[styles.label, { color: colors.text.tertiary }]}>
        {labels.sortBy}
      </Text>
      <View style={[styles.options, isWide ? styles.optionsWide : null]}>
        {showExtendedProfile ? (
          <Interactive
            hoverStyle={hover}
            style={[
              styles.button,
              { backgroundColor: colors.background.secondary },
              sortBy === 'reputation' && {
                backgroundColor: withAlpha(colors.primary[500], 'medium'),
              },
            ]}
            onPress={() => setSortBy('reputation')}
          >
            <Ionicons
              name="star-outline"
              size={14}
              color={
                sortBy === 'reputation'
                  ? colors.primary[500]
                  : colors.text.secondary
              }
            />
            <Text
              style={[
                styles.text,
                { color: colors.text.secondary },
                sortBy === 'reputation' && { color: colors.primary[500] },
              ]}
            >
              {labels.sortReputation}
            </Text>
          </Interactive>
        ) : null}
        <Interactive
          hoverStyle={hover}
          style={[
            styles.button,
            { backgroundColor: colors.background.secondary },
            sortBy === 'name' && {
              backgroundColor: withAlpha(colors.primary[500], 'medium'),
            },
          ]}
          onPress={() => setSortBy('name')}
        >
          <Ionicons
            name="text-outline"
            size={14}
            color={
              sortBy === 'name' ? colors.primary[500] : colors.text.secondary
            }
          />
          <Text
            style={[
              styles.text,
              { color: colors.text.secondary },
              sortBy === 'name' && { color: colors.primary[500] },
            ]}
          >
            {labels.sortName}
          </Text>
        </Interactive>
        {showExtendedProfile ? (
          <Interactive
            hoverStyle={hover}
            style={[
              styles.button,
              { backgroundColor: colors.background.secondary },
              sortBy === 'online' && {
                backgroundColor: withAlpha(colors.primary[500], 'medium'),
              },
            ]}
            onPress={() => setSortBy('online')}
          >
            <Ionicons
              name="radio-button-on-outline"
              size={14}
              color={
                sortBy === 'online'
                  ? colors.primary[500]
                  : colors.text.secondary
              }
            />
            <Text
              style={[
                styles.text,
                { color: colors.text.secondary },
                sortBy === 'online' && { color: colors.primary[500] },
              ]}
            >
              {labels.sortOnline}
            </Text>
          </Interactive>
        ) : null}
      </View>
    </View>
  );
}

export default SortOptions;
