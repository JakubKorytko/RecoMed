import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAppRouter } from '@navigation';
import Card from '@components/Card';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useContent } from '@src/context/ContentContext';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { transformTransition } from '@src/theme/animations';
import styles from './styles';
import type { InteractionCheckerCardProps } from './types';

const ARROW_TRANSITION = transformTransition(150);

function InteractionCheckerCard({
  onPress,
  style,
  horizontal = false,
}: InteractionCheckerCardProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { isWide } = useResponsiveLayout();
  const { contentGroup } = useContent();
  const checker = contentGroup('drugLookup.interactionChecker');

  const handlePress =
    onPress ?? (() => router.push('/tools/interaction-checker'));

  return (
    <Card
      style={[
        styles.card,
        isWide ? styles.cardWide : null,
        horizontal ? styles.cardHorizontal : null,
        style,
        {
          backgroundColor: 'transparent',
          borderColor: colors.border.light,
        },
      ]}
    >
      <View
        style={[styles.header, horizontal ? styles.headerHorizontal : null]}
      >
        <Ionicons
          name="git-compare-outline"
          size={24}
          color={colors.primary[400]}
        />
        <View style={styles.text}>
          <Text style={[styles.title, { color: colors.text.primary }]}>
            {checker.title}
          </Text>
          <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
            {checker.subtitle}
          </Text>
        </View>
      </View>
      <Interactive
        style={[
          styles.button,
          isWide ? styles.buttonWide : null,
          horizontal ? styles.buttonHorizontal : null,
          { borderColor: colors.primary[500] },
        ]}
        hoverStyle={{
          backgroundColor: withAlpha(colors.primary[500], 'subtle'),
        }}
        onPress={handlePress}
      >
        {({ hovered }) => (
          <>
            <Text style={[styles.buttonText, { color: colors.primary[400] }]}>
              {checker.button}
            </Text>
            <Animated.View
              style={[
                ARROW_TRANSITION,
                { transform: [{ translateX: hovered ? 4 : 0 }] },
              ]}
            >
              <Ionicons
                name="arrow-forward"
                size={18}
                color={colors.primary[400]}
              />
            </Animated.View>
          </>
        )}
      </Interactive>
    </Card>
  );
}

export default InteractionCheckerCard;
