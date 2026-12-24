import React from 'react';
import { View } from 'react-native';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import ReportModal from '@components/ReportModal';
import PhysicianProfileCompact from '#app/PhysicianProfile/Compact';
import PhysicianProfileWide from '#app/PhysicianProfile/Wide';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import type { PhysicianProfileScreenContentProps } from './types';

function PhysicianProfileScreenContent({
  isWide,
  viewProps,
  status,
  handleMoreOptions,
  reportTarget,
  setReportTarget,
  onBack,
}: PhysicianProfileScreenContentProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const profileBody =
    viewProps &&
    (isWide ? (
      <PhysicianProfileWide {...viewProps} />
    ) : (
      <PhysicianProfileCompact {...viewProps} />
    ));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <Header
        title={content('physician.title')}
        showBack
        onBack={onBack}
        rightAction={{
          icon: 'ellipsis-horizontal',
          onPress: handleMoreOptions,
        }}
      />
      <View style={{ flex: 1, minHeight: 0 }}>
        {profileBody ?? <ApiStatusView status={status}>{null}</ApiStatusView>}
      </View>
      <ReportModal
        visible={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        reportTarget={reportTarget}
      />
    </View>
  );
}

export default PhysicianProfileScreenContent;
