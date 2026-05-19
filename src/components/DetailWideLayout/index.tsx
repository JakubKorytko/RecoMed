import React, { useState } from 'react';
import { Platform, View } from 'react-native';
import ScrollView from '@components/ScrollView';
import styles, { THREAD_SCROLL_PADDING } from './styles';
import { ThreadPaneLayoutProvider } from './ThreadPaneLayoutContext';
import type { DetailWideLayoutProps } from './types';
import type { LayoutChangeEvent } from 'react-native';

function DetailWideLayout({
  details,
  thread,
  composer,
  setThreadScrollView,
  onThreadScroll,
  threadBorderColor,
  threadBackgroundColor,
  composerBorderColor,
  composerBackgroundColor,
}: DetailWideLayoutProps) {
  const [threadViewportWidth, setThreadViewportWidth] = useState(0);

  const handleThreadScrollHostLayout = (event: LayoutChangeEvent) => {
    setThreadViewportWidth(event.nativeEvent.layout.width);
  };

  const threadContentWidth = Math.max(
    0,
    threadViewportWidth - THREAD_SCROLL_PADDING * 2,
  );

  const threadContentSizeStyle =
    threadContentWidth > 0
      ? { width: threadContentWidth, maxWidth: threadContentWidth }
      : null;

  return (
    <View style={styles.centerHost}>
      <View style={styles.shell}>
        <View style={styles.detailsPane}>
          <ScrollView
            style={styles.detailsScroll}
            showsVerticalScrollIndicator
            scrollBarPadding={16}
            contentContainerStyle={styles.detailsScrollContent}
          >
            {details}
          </ScrollView>
        </View>

        <View style={styles.threadPane}>
          <View
            style={[
              styles.threadCard,
              {
                backgroundColor: threadBackgroundColor,
                borderColor: threadBorderColor,
              },
            ]}
          >
            <View style={styles.threadBody}>
              <View
                style={styles.threadScrollHost}
                onLayout={handleThreadScrollHostLayout}
              >
                <ScrollView
                  ref={setThreadScrollView}
                  style={styles.threadScroll}
                  showsVerticalScrollIndicator={true}
                  contentContainerStyle={[
                    styles.threadScrollContent,
                    threadViewportWidth > 0
                      ? {
                          width: threadViewportWidth,
                          maxWidth: threadViewportWidth,
                          alignSelf: 'flex-start',
                        }
                      : null,
                    Platform.OS === 'web' ? { minWidth: 0 } : null,
                  ]}
                  scrollEventThrottle={16}
                  onScroll={
                    onThreadScroll
                      ? (event) => {
                          onThreadScroll(event.nativeEvent.contentOffset.y);
                        }
                      : undefined
                  }
                  keyboardShouldPersistTaps="handled"
                >
                  <ThreadPaneLayoutProvider
                    contentWidth={
                      threadContentWidth > 0 ? threadContentWidth : null
                    }
                  >
                    <View
                      style={[styles.threadContent, threadContentSizeStyle]}
                    >
                      {thread}
                    </View>
                  </ThreadPaneLayoutProvider>
                </ScrollView>
              </View>
              <View
                style={[
                  styles.threadComposer,
                  {
                    borderTopColor: composerBorderColor,
                    backgroundColor: composerBackgroundColor,
                  },
                ]}
              >
                {composer}
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

export default DetailWideLayout;
