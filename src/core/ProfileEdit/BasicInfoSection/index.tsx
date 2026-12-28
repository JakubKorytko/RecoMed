import React from 'react';
import { View } from 'react-native';
import FormField from '@components/FormField';
import SectionTitle from '@components/SectionTitle';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import useSectionCardStyle from '#app/ProfileEdit/useSectionCardStyle';
import INPUT_LIMITS from '@src/constants/inputLimits';
import styles from './styles';

function BasicInfoSection() {
  const { labels, form, actions, ui } = useProfileEdit();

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
        maxLength={INPUT_LIMITS.fullName}
        error={ui.errors.name}
      />
      <FormField
        label={labels.email}
        required
        placeholder={labels.enterEmail}
        value={form.email}
        onChangeText={actions.setEmail}
        maxLength={INPUT_LIMITS.email}
        error={ui.errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
      />
    </View>
  );
}

export default BasicInfoSection;
