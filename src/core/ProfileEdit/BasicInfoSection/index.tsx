import React from 'react';
import { View } from 'react-native';
import FormField from '@components/FormField';
import SectionTitle from '@components/SectionTitle';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import useSectionCardStyle from '#app/ProfileEdit/useSectionCardStyle';
import styles from './styles';

function BasicInfoSection() {
  const { labels, form, actions } = useProfileEdit();

  const cardStyle = useSectionCardStyle();

  return (
    <View style={[styles.section, cardStyle]}>
      <SectionTitle title={labels.basicInfo} />
      <FormField
        label={labels.fullName}
        required
        placeholder={labels.enterFullName}
        value={form.name}
        onChangeText={actions.setName}
      />
      <FormField
        label={labels.email}
        required
        placeholder={labels.enterEmail}
        value={form.email}
        onChangeText={actions.setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
    </View>
  );
}

export default BasicInfoSection;
