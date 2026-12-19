import React from 'react';
import { Text } from 'react-native';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { PhysicianBioProps } from './types';

function PhysicianBio({ bio }: PhysicianBioProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <Card style={[styles.bioCard, isWide ? styles.bioCardWide : null]}>
      <Text style={[styles.sectionTitle, { color: colors.text.tertiary }]}>
        {content('physician.about')}
      </Text>
      <Text style={[styles.bioText, { color: colors.text.secondary }]}>
        {bio}
      </Text>
    </Card>
  );
}

export default PhysicianBio;
