import React from 'react';
import { View } from 'react-native';
import Avatar from '@components/Avatar';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';

type ReplyAuthor = { id: number; name: string; avatar: string | null };

function ReplyAvatars({ replies }: { replies: { author: ReplyAuthor }[] }) {
  const { colors } = useTheme();
  const authors = replies
    .map((reply) => reply.author)
    .filter((a, i, all) => all.findIndex((b) => b.id === a.id) === i)
    .slice(0, 3);

  return (
    <View style={styles.replyAvatars}>
      {authors.map((author, index) => (
        <View
          key={author.id}
          style={[
            styles.replyAvatar,
            index > 0 ? styles.replyAvatarOverlap : null,
            { borderColor: colors.background.secondary },
          ]}
        >
          <Avatar name={author.name} uri={author.avatar} size="xs" />
        </View>
      ))}
    </View>
  );
}

export default ReplyAvatars;
