import { useState } from 'react';
import { useContent } from '@src/context/ContentContext';
import type { TagPicker } from './types';

const MAX_TAGS = 5;

function useDiscussionTags(): TagPicker {
  const { contentGroup } = useContent();
  const suggestions = Object.values(
    contentGroup('discussions.new.tagSuggestions'),
  );
  const [selected, setSelected] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');

  const toggle = (tag: string) => {
    setSelected((prev) => {
      if (prev.includes(tag)) return prev.filter((t) => t !== tag);
      return prev.length < MAX_TAGS ? [...prev, tag] : prev;
    });
  };

  const addCustom = () => {
    // The hash is added on display.
    const tag = customTag
      .trim()
      .toLowerCase()
      .replace(/^#+\s*/, '')
      .replace(/\s+/g, '-');
    if (tag && !selected.includes(tag) && selected.length < MAX_TAGS) {
      setSelected((prev) => [...prev, tag]);
      setCustomTag('');
    }
  };

  return {
    selected,
    setSelected,
    suggestions,
    customTag,
    setCustomTag,
    toggle,
    addCustom,
    max: MAX_TAGS,
  };
}

export default useDiscussionTags;
