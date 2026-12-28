import React, { useState } from 'react';
import { Text, View } from 'react-native';
import ChipEntry from '@components/ChipEntry';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import INPUT_LIMITS from '@src/constants/inputLimits';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';

function CurrentMedicationsField() {
  const { colors } = useTheme();
  const { labels, state, actions } = useCaseNew();
  const [typed, setTyped] = useState('');

  // The form keeps one line per medication, the last one may still be being typed.
  const lines = state.currentMedications.split('\n').filter(Boolean);
  const draft = lines.at(-1) === typed.trim() ? typed : '';
  const added = draft ? lines.slice(0, -1) : lines;
  const save = (items: string[]) =>
    actions.setCurrentMedications([...new Set(items)].join('\n'));

  return (
    <View style={{ marginBottom: Sizes.spacing.lg }}>
      <Text
        style={[
          Typography.label.lg,
          { color: colors.text.primary, marginBottom: Sizes.spacing.sm },
        ]}
      >
        {labels.currentMedicationsLabel}
      </Text>
      <ChipEntry
        placeholder={labels.currentMedicationsPlaceholder}
        value={draft}
        onChangeText={(text) => {
          setTyped(text);
          save([...added, text.trim()].filter(Boolean));
        }}
        onAdd={() => setTyped('')}
        maxLength={INPUT_LIMITS.caseListItem}
        items={added}
        onRemove={(item) =>
          save(
            [...added.filter((other) => other !== item), draft].filter(Boolean),
          )
        }
      />
    </View>
  );
}

export default CurrentMedicationsField;
