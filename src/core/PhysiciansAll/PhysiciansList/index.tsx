import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useAppRouter } from '@navigation';
import ApiStatusView from '@components/ApiStatusView';
import Reveal from '@components/Reveal';
import useCascadeOnce from '@src/hooks/useCascadeOnce';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import PhysicianCard from '#app/PhysiciansAll/PhysicianCard';
import styles from './styles';

function PhysiciansList() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { labels, physicians, physiciansStatus } = usePhysiciansAll();
  const play = useCascadeOnce('physicians-all');

  return (
    <ApiStatusView
      status={physiciansStatus}
      placeholderItemStyle={
        isWide
          ? { minHeight: 160, borderRadius: 18, width: '48%' }
          : { minHeight: 170, borderRadius: 18 }
      }
      placeholderCount={2}
      placeholderListStyle={isWide ? styles.placeholderListWide : undefined}
      placeholderContainerStyle={
        isWide ? styles.placeholderContainerWide : undefined
      }
    >
      <View style={[styles.container, isWide ? styles.containerWide : null]}>
        {physicians.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="people-outline"
              size={48}
              color={colors.neutral[500]}
            />
            <Text style={[styles.emptyText, { color: colors.text.tertiary }]}>
              {labels.empty}
            </Text>
          </View>
        ) : (
          <View style={[styles.list, isWide ? styles.listWide : null]}>
            {physicians.map((physician, index) => (
              <View
                key={physician.id}
                style={isWide ? styles.cardWide : undefined}
              >
                <Reveal index={Math.min(index, 8)} play={play}>
                  <PhysicianCard
                    physician={physician}
                    onPress={() => router.push(`/physicians/${physician.id}`)}
                  />
                </Reveal>
              </View>
            ))}
          </View>
        )}
      </View>
    </ApiStatusView>
  );
}

export default PhysiciansList;
