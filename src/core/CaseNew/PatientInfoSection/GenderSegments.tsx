import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';
import type { KeyAsString } from 'type-fest';
import type { AnimatedViewStyle } from '@src/theme/animations';

const PILL_TRANSITION: AnimatedViewStyle = {
  transitionProperty: ['left'],
  transitionDuration: 220,
  transitionTimingFunction: 'ease-out',
};

// Segmented control whose highlight slides to the chosen option.
function GenderSegments() {
  const { colors } = useTheme();
  const { state, genderLabels, actions } = useCaseNew();
  const [width, setWidth] = useState(0);
  const genders = Object.keys(genderLabels) as KeyAsString<
    typeof genderLabels
  >[];
  const segmentWidth = width / genders.length;
  const selectedIndex = genders.indexOf(state.patientGender);

  return (
    <View
      style={[styles.segments, { borderColor: colors.border.default }]}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.pill,
            {
              width: segmentWidth,
              left: selectedIndex * segmentWidth,
              backgroundColor: withAlpha(colors.primary[500], 'soft'),
            },
            PILL_TRANSITION,
          ]}
        />
      ) : null}
      {genders.map((gender) => (
        <Interactive
          key={gender}
          style={styles.segment}
          hoverStyle={{
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          }}
          pressedScale={0.96}
          onPress={() => actions.setPatientGender(gender)}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  state.patientGender === gender
                    ? colors.primary[500]
                    : colors.text.secondary,
              },
            ]}
          >
            {genderLabels[gender]}
          </Text>
        </Interactive>
      ))}
    </View>
  );
}

export default GenderSegments;
