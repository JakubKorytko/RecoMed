import React from 'react';
import { Text } from 'react-native';
import Card from '@components/Card';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import styles from './styles';
import type { APITypes } from '@api';

function VerificationHistory({
  events,
}: {
  events: APITypes.User.VerificationEvent[];
}) {
  const { colors } = useTheme();
  const { content, locale } = useContent();

  if (events.length === 0) return null;

  return (
    <>
      <Text style={[styles.historyTitle, { color: colors.text.primary }]}>
        {content('verification.moderation.history')}
      </Text>
      {events.slice(0, 5).map((event) => (
        <Card key={event.id} style={styles.card}>
          <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
            {event.name}:{' '}
            {content(
              event.decision === 'verified'
                ? 'verification.moderation.approved'
                : 'verification.moderation.rejected',
            )}
          </Text>
          <Text style={[styles.fact, { color: colors.text.secondary }]}>
            {content(
              'verification.moderation.decidedBy',
              event.actorName,
              formatDateAndTime(event.createdAt, 'date', locale),
            )}
          </Text>
          {event.reason ? (
            <Text style={[styles.fact, { color: colors.text.secondary }]}>
              {content('moderation.banReason', event.reason)}
            </Text>
          ) : null}
        </Card>
      ))}
    </>
  );
}

export default VerificationHistory;
