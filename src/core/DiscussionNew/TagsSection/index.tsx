import React from 'react';
import ChipEntry from '@components/ChipEntry';
import ChipSelector from '@components/ChipSelector';
import { useContent } from '@src/context/ContentContext';
import type { TagsSectionProps } from './types';

function TagsSection({ picker }: TagsSectionProps) {
  const {
    selected: tags,
    suggestions,
    customTag,
    max: maxTags,
    toggle: onToggleTag,
    setCustomTag: onCustomTagChange,
    addCustom: onAddCustomTag,
  } = picker;
  const { content } = useContent();
  const customTags = tags.filter((tag) => !suggestions.includes(tag));

  return (
    <>
      <ChipSelector
        options={suggestions}
        selected={tags}
        onToggle={onToggleTag}
        prefix="#"
        showCheckmark={false}
        maxSelected={maxTags}
      />
      <ChipEntry
        placeholder={content('discussions.new.addTag')}
        value={customTag}
        onChangeText={onCustomTagChange}
        onAdd={onAddCustomTag}
        items={customTags.map((tag) => `#${tag}`)}
        onRemove={(item) => onToggleTag(item.slice(1))}
        addDisabled={tags.length >= maxTags}
        maxLength={30}
      />
    </>
  );
}

export default TagsSection;
