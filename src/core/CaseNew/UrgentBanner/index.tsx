import React from 'react';
import { Switch } from 'react-native';
import InfoBanner from '@components/InfoBanner';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function UrgentBanner() {
  const { colors } = useTheme();
  const { labels, state, actions } = useCaseNew();

  return (
    <InfoBanner
      variant="error"
      title={labels.urgentTitle}
      message={labels.urgentMessage}
      icon="warning"
      rightElement={
        <Switch
          value={state.isUrgent}
          onValueChange={actions.setIsUrgent}
          trackColor={{ false: colors.neutral[400], true: colors.error }}
          thumbColor="#FFFFFF"
        />
      }
      containerStyle={styles.urgentCard}
    />
  );
}

export default UrgentBanner;
