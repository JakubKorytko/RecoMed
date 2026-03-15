import React from 'react';
import { View } from 'react-native';
import FormField from '@components/FormField';
import SectionTitle from '@components/SectionTitle';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import styles from './styles';

function AboutSection() {
  const { labels, form, actions } = useProfileEdit();

  return (
    <View style={styles.section}>
      <SectionTitle title={labels.about} />
      <FormField
        label={labels.bio}
        placeholder={labels.writeBio}
        value={form.bio}
        onChangeText={actions.setBio}
        multiline
        numberOfLines={4}
        maxLength={500}
        showCharCount
        hint={labels.bioHint}
      />
    </View>
  );
}

export default AboutSection;
