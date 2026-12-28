import React from 'react';
import { View } from 'react-native';
import FormField from '@components/FormField';
import SectionTitle from '@components/SectionTitle';
import SpecializationPicker from '#app/ProfileEdit/SpecializationPicker';
import { useProfileEdit } from '#app/ProfileEdit/Context';
import useSectionCardStyle from '#app/ProfileEdit/useSectionCardStyle';
import INPUT_LIMITS from '@src/constants/inputLimits';
import styles from './styles';

function ProfessionalInfoSection() {
  const { labels, form, actions, ui } = useProfileEdit();

  const cardStyle = useSectionCardStyle();

  return (
    <View style={[styles.section, cardStyle]}>
      <SectionTitle title={labels.professionalInfo} />
      <FormField
        label={labels.hospitalInstitution}
        required
        placeholder={labels.enterHospital}
        value={form.hospital}
        onChangeText={actions.setHospital}
        maxLength={INPUT_LIMITS.hospital}
        error={ui.errors.hospital}
      />
      <SpecializationPicker />
      <FormField
        label={labels.yearsOfExperience}
        placeholder={labels.years}
        value={form.yearsOfExperience}
        onChangeText={(text) =>
          actions.setYearsOfExperience(text.replace(/\D/g, ''))
        }
        keyboardType="numeric"
        maxLength={2}
        containerStyle={{ width: 170 }}
      />
      <FormField
        label={labels.credentials}
        placeholder={labels.enterCredentials}
        value={form.credentials}
        onChangeText={actions.setCredentials}
        hint={labels.credentialsHint}
      />
    </View>
  );
}

export default ProfessionalInfoSection;
