import React from 'react';
import { Image, Text, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import values from '@src/values';
import styles from './styles';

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
        showsHorizontalScrollIndicator={true}
        scrollBarPadding={16}
        contentContainerStyle={styles.scroll}
      >
        {values.teamMembers.map((member, index) => (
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
            {member.avatar ? (
              <Image source={member.avatar} style={styles.avatar} />
            ) : (
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: colors.primary[600] },
                ]}
              >
                <Text style={[styles.avatarText, { color: '#FFFFFF' }]}>
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </Text>
              </View>
            )}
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
