import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import ApiStatusView from '@components/ApiStatusView';
import { useTheme } from '@src/context/ThemeContext';
import { usePhysiciansAll } from '#app/PhysiciansAll/Context';
import PhysicianCard from '#app/PhysiciansAll/PhysicianCard';
import styles from './styles';

function PhysiciansList() {
  const router = useRouter();
  const { colors } = useTheme();
  const { labels, physicians, physiciansStatus } = usePhysiciansAll();

  return (
    <ApiStatusView
      status={physiciansStatus}
      placeholderItemStyle={{ minHeight: 170, borderRadius: 18 }}
      placeholderCount={2}
    >
      <View style={styles.container}>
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
          physicians.map((physician) => (
            <PhysicianCard
              key={physician.id}
              physician={physician}
              onPress={() => router.push(`/physicians/${physician.id}`)}
            />
          ))
        )}
      </View>
    </ApiStatusView>
  );
}

export default PhysiciansList;
