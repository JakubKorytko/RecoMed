import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import CaseTitleField from '#app/CaseNew/Fields/CaseTitleField';
import DescriptionField from '#app/CaseNew/Fields/DescriptionField';
import SectionCard from '#app/CaseNew/SectionCard';
import UrgentRow from '#app/CaseNew/UrgentRow';
import { useCaseNew } from '#app/CaseNew/Context';

function BasicsCard() {
  const { colors } = useTheme();
  const { state } = useCaseNew();

  return (
    <SectionCard
      index={0}
      accentColor={state.isUrgent ? colors.error : undefined}
    >
      <CaseTitleField />
      <UrgentRow />
      <DescriptionField />
    </SectionCard>
  );
}

export default BasicsCard;
