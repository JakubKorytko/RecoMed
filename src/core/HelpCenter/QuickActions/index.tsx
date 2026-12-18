import React from 'react';
import Card from '@components/Card';
import ListItem from '@components/ListItem';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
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
        iconBackground={withAlpha(colors.primary[500], 'medium')}
        title={actions.contactSupport}
        subtitle={actions.contactSupportSubtitle}
        onPress={onContactSupport}
      />
      <ListItem
        icon="bug-outline"
        iconColor={colors.error}
        iconBackground={withAlpha(colors.error, 'medium')}
        title={actions.reportBug}
        subtitle={actions.reportBugSubtitle}
        onPress={onReportBug}
      />
      <ListItem
        icon="bulb-outline"
        iconColor={colors.warning}
        iconBackground={withAlpha(colors.warning, 'medium')}
        title={actions.featureRequest}
        subtitle={actions.featureRequestSubtitle}
        onPress={onFeatureRequest}
      />
      <ListItem
        icon="book-outline"
        iconColor={colors.info}
        iconBackground={withAlpha(colors.info, 'medium')}
        title={actions.communityGuidelines}
        subtitle={actions.communityGuidelinesSubtitle}
        onPress={onCommunityGuidelines}
        showBorder={false}
      />
    </Card>
  );
}

export default QuickActions;
