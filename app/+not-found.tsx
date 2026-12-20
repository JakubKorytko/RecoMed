import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Button from '@components/Button';
import EcgLine from '@components/EcgLine';
import Header from '@components/Header';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import Colors from '@src/theme/colors';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';

function NotFoundScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('common.pageNotFoundTitle')}
        showBack
        onBack={() => router.back()}
      />

      <View
        style={[
          styles.content,
          isWide ? styles.contentWide : null,
          {
            backgroundColor: colors.background.secondary,
            borderColor: colors.border.default,
          },
        ]}
      >
        <EcgLine
          color={colors.primary[500]}
          mutedColor={withAlpha(colors.primary[500], 'strong')}
        />
        <Text style={[styles.title, { color: colors.text.primary }]}>404</Text>
        <Text style={[styles.message, { color: colors.text.secondary }]}>
          {content('common.pageNotFoundMessage')}
        </Text>

        <View style={styles.actions}>
          <Button
            title={content('common.goHome')}
            onPress={() => router.replace('/')}
            variant="outline"
            textStyle={{ color: colors.primary[500] }}
            style={{
              ...styles.actionButton,
              borderColor: colors.primary[500],
              backgroundColor: withAlpha(colors.primary[500], 'subtle'),
            }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  content: {
    flex: 1,
    margin: Sizes.spacing.lg,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Sizes.spacing.md,
  },
  contentWide: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 760,
    flex: 0,
    minHeight: 360,
    marginTop: Sizes.spacing.xxl,
    marginBottom: Sizes.spacing.xxl,
  },
  title: {
    ...Typography.headline.lg,
    textAlign: 'center',
  },
  message: {
    ...Typography.body.md,
    textAlign: 'center',
    maxWidth: 520,
  },
  actions: {
    marginTop: Sizes.spacing.sm,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Sizes.spacing.sm,
  },
  actionButton: {
    minWidth: 140,
  },
});

export default NotFoundScreen;
