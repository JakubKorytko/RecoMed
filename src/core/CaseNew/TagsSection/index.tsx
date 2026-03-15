import React from 'react';
import { View } from 'react-native';
import ChipSelector from '@components/ChipSelector';
import SectionTitle from '@components/SectionTitle';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function TagsSection() {
  const { labels, state, actions, tagSuggestionList } = useCaseNew();

  return (
    <View style={styles.section}>
      <SectionTitle title={labels.tagsTitle} />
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
