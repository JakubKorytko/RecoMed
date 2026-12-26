import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useAppRouter } from '@navigation';
import Header from '@components/Header';
import Interactive from '@components/Interactive';
import ScrollView from '@components/ScrollView';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import withAlpha from '@src/theme/withAlpha';
import TutorialPlayer from './TutorialPlayer';
import TUTORIALS from './tutorials';
import styles from './styles';

function VideoTutorialsScreen() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content, language } = useContent();
  const { isWide } = useResponsiveLayout();
  const [selectedId, setSelectedId] = useState(TUTORIALS[0].id);
  const selected = TUTORIALS.find((item) => item.id === selectedId);
  if (!selected) return null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <Header
        title={content('videoTutorials.title')}
        showBack
        onBack={() => router.back()}
      />
      {/* Android crashes in libhwui when the stretch overscroll distorts the video surface */}
      <ScrollView
        overScrollMode="never"
        contentContainerStyle={[
          styles.content,
          isWide ? styles.contentWide : null,
        ]}
      >
        <View style={styles.stage}>
          <TutorialPlayer
            key={`${selected.id}-${isWide ? 'wide' : 'narrow'}-${language}`}
            source={(isWide ? selected.wide : selected.narrow)[language]}
            isPortrait={!isWide}
          />
          <Text style={[styles.stageTitle, { color: colors.text.primary }]}>
            {content(`videoTutorials.items.${selected.id}.title`)}
          </Text>
          <Text
            style={[styles.stageDescription, { color: colors.text.secondary }]}
          >
            {content(`videoTutorials.items.${selected.id}.description`)}
          </Text>
        </View>
        <View style={[styles.list, isWide ? styles.listWide : null]}>
          {TUTORIALS.map((item) => {
            const active = item.id === selected.id;
            return (
              <Interactive
                key={item.id}
                onPress={() => setSelectedId(item.id)}
                style={[
                  styles.row,
                  {
                    backgroundColor: active
                      ? withAlpha(colors.primary[500], 'subtle')
                      : colors.background.secondary,
                    borderColor: active
                      ? colors.primary[500]
                      : colors.border.default,
                  },
                ]}
              >
                <Ionicons
                  name={active ? 'play-circle' : 'play-circle-outline'}
                  size={28}
                  color={colors.primary[500]}
                />
                <View style={styles.rowText}>
                  <Text
                    style={[styles.rowTitle, { color: colors.text.primary }]}
                  >
                    {content(`videoTutorials.items.${item.id}.title`)}
                  </Text>
                  <Text
                    style={[
                      styles.rowDescription,
                      { color: colors.text.secondary },
                    ]}
                    numberOfLines={2}
                  >
                    {content(`videoTutorials.items.${item.id}.description`)}
                  </Text>
                </View>
              </Interactive>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

export default VideoTutorialsScreen;
