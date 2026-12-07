import { useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { InvestHeader } from './InvestHeader';
import { StoryBody } from './StoryBody';
import { TaskTabBar } from './TaskTabBar';
import { theme } from './theme';

/** How much of the hero sits below the fold, so the body has something to scroll. */
const OVERSCROLL = 120;

export default function Task2Screen({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [bodyHeight, setBodyHeight] = useState(0);

  // As tall as the visible body plus a little extra, so the story fills the screen,
  // keeps the headline above the fold and still scrolls instead of dead-ending.
  const heroHeight =
    bodyHeight > 0 ? Math.round(bodyHeight + OVERSCROLL) : Math.round(height * 0.62);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + theme.space.sm }]}>
      <InvestHeader />

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
        onLayout={(event) => setBodyHeight(event.nativeEvent.layout.height)}
      >
        <StoryBody
          heroHeight={heroHeight}
          photoTail={OVERSCROLL}
          visibleHeight={bodyHeight}
          onBack={onBack}
        />
      </ScrollView>

      <TaskTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingBottom: theme.space.md,
  },
});
