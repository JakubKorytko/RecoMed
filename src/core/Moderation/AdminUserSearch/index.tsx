import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import Card from '@components/Card';
import Button from '@components/Button';
import styles from './styles';
import type { AdminUserSearchProps } from '#app/Moderation/AdminUserSearch/types';

const ROLE_OPTIONS = [
  'physician',
  'specialist',
  'resident',
  'admin',
  'moderator',
  'support_staff',
] as const;

function AdminUserSearch({
  userSearchQuery,
  users,
  changeUserRole,
  roleBusyUserId,
}: AdminUserSearchProps) {
  const { colors } = useTheme();

  if (!userSearchQuery.trim()) {
    return (
      <Card>
        <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
          Type a query to find users.
        </Text>
      </Card>
    );
  }

  if (users.length === 0) {
    return (
      <Card>
        <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
          No users found.
        </Text>
      </Card>
    );
  }

  return users.map((user) => (
    <Card key={`user-${user.id}`} style={styles.card}>
      <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
        {user.name} (#{user.id})
      </Text>
      <Text style={[styles.cardMeta, { color: colors.text.secondary }]}>
        Current role: {user.role}
      </Text>
      <View style={styles.roleButtonsRow}>
        {ROLE_OPTIONS.map((role) => (
          <Button
            key={`${user.id}-${role}`}
            title={role}
            size="sm"
            variant={user.role === role ? 'primary' : 'outline'}
            onPress={() => {
              void changeUserRole(user.id, role);
            }}
            disabled={user.role === role || roleBusyUserId === user.id}
            loading={roleBusyUserId === user.id}
            style={styles.roleButton}
          />
        ))}
      </View>
    </Card>
  ));
}

export default AdminUserSearch;
