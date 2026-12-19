import React from 'react';
import { View } from 'react-native';
import ChipSelector from '@components/ChipSelector';
import { useCaseNew } from '#app/CaseNew/Context';

function TagsSection() {
  const { state, actions, tagSuggestionList } = useCaseNew();

  return (
    <View>
      <ChipSelector
        options={tagSuggestionList}
        selected={state.tags}
        onToggle={actions.toggleTag}
        prefix="#"
        showCheckmark={false}
      />
    </View>
  );
}

export default TagsSection;
