import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

function InteractionCheckerCard() {
  const router = useRouter();
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const checker = contentGroup('drugLookup.interactionChecker');

  return (
    <Card
      style={[
        styles.card,
        {
          backgroundColor: colors.primary[500] + '10',
          borderColor: colors.primary[500] + '30',
        },
      ]}
    >
      <View style={styles.header}>
        <Ionicons
          name="git-compare-outline"
          size={24}
          color={colors.primary[500]}
        />
        <View style={styles.text}>
          <Text style={[styles.title, { color: colors.primary[400] }]}>
            {checker.title}
          </Text>
          <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
            {checker.subtitle}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary[500] }]}
        onPress={() => router.push('/tools/interaction-checker')}
      >
        <Text style={styles.buttonText}>{checker.button}</Text>
        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
      </TouchableOpacity>
    </Card>
  );
}

export default InteractionCheckerCard;
