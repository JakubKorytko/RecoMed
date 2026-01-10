import React from 'react';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { QuickActionsProps } from './types';

function QuickActions({
  onContactSupport,
  onReportBug,
  onFeatureRequest,
  onCommunityGuidelines,
}: QuickActionsProps) {
  const { colors } = useTheme();
  const { contentGroup } = useContent();
  const actions = contentGroup('helpCenter.quickActions');

  return (
    <Card style={styles.card}>
      <ListItem
        icon="chatbubble-ellipses-outline"
        iconColor={colors.primary[500]}
        iconBackground={colors.primary[500] + '20'}
        title={actions.contactSupport}
        subtitle={actions.contactSupportSubtitle}
        onPress={onContactSupport}
      />
      <ListItem
        icon="bug-outline"
        iconColor={colors.error}
        iconBackground={colors.error + '20'}
        title={actions.reportBug}
        subtitle={actions.reportBugSubtitle}
        onPress={onReportBug}
      />
      <ListItem
        icon="bulb-outline"
        iconColor={colors.warning}
        iconBackground={colors.warning + '20'}
        title={actions.featureRequest}
        subtitle={actions.featureRequestSubtitle}
        onPress={onFeatureRequest}
      />
      <ListItem
        icon="book-outline"
        iconColor={colors.info}
        iconBackground={colors.info + '20'}
        title={actions.communityGuidelines}
        subtitle={actions.communityGuidelinesSubtitle}
        onPress={onCommunityGuidelines}
        showBorder={false}
      />
    </Card>
  );
}

export default QuickActions;
