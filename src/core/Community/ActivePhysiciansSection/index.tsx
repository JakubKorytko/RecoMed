import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import ApiStatusView from '@components/ApiStatusView';
import PhysicianCard from '@components/PhysicianCard';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import styles from '#app/Community/styles';
import type { ActivePhysiciansSectionProps } from './types';

function ActivePhysiciansSection({
  physicians,
  physiciansStatus,
  isWide,
  onPhysicianPress,
  openAllPhysicians,
  onRetry,
}: ActivePhysiciansSectionProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={isWide ? styles.sectionWide : styles.section}>
      <View
        style={[styles.sectionHeader, isWide ? styles.sectionHeaderWide : null]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>
          {content('community.activePhysicians')}
        </Text>
        <TouchableOpacity onPress={openAllPhysicians}>
          <Text style={[styles.seeAllText, { color: colors.primary[500] }]}>
            {content('community.seeAll')}
          </Text>
        </TouchableOpacity>
      </View>
      <ApiStatusView
        status={physiciansStatus}
        onRetry={onRetry}
        placeholderItemStyle={{
          width: 164,
          minHeight: 88,
          borderRadius: 14,
        }}
        placeholderContainerStyle={{
          paddingHorizontal: isWide ? 0 : Sizes.spacing.lg,
        }}
        placeholderListStyle={{ flexDirection: 'row' }}
        placeholderGap={Sizes.spacing.sm}
        placeholderCount={3}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.physiciansScroll,
            isWide ? styles.physiciansScrollWide : null,
          ]}
        >
          {physicians
            .filter((p) => p.isOnline)
            .slice(0, 6)
            .map((physician) => (
              <PhysicianCard
                key={physician.id}
                physician={physician}
                variant="compact"
                onPress={() => onPhysicianPress(physician)}
              />
            ))}
        </ScrollView>
      </ApiStatusView>
    </View>
  );
}

export default ActivePhysiciansSection;
