import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';

const teamMembers = [
  { name: 'Dr. Sarah Chen', role: 'CEO & Co-founder' },
  { name: 'Dr. Michael Roberts', role: 'Chief Medical Officer' },
  { name: 'Emily Watson', role: 'CTO' },
  { name: 'James Park', role: 'Head of Product' },
];

function TeamSection() {
  const { colors } = useTheme();
  const { content } = useContent();

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {content('about.team.title')}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {teamMembers.map((member, index) => (
          <View
            key={index}
            style={[
              styles.member,
              {
                backgroundColor: colors.background.secondary,
                borderColor: colors.border.default,
              },
            ]}
          >
            <View
              style={[styles.avatar, { backgroundColor: colors.primary[600] }]}
            >
              <Text style={[styles.avatarText, { color: '#FFFFFF' }]}>
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </Text>
            </View>
            <Text style={[styles.name, { color: colors.text.primary }]}>
              {member.name}
            </Text>
            <Text style={[styles.role, { color: colors.text.tertiary }]}>
              {member.role}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default TeamSection;
