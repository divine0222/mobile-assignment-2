import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from './theme';

const HERO = require('./assets/hero.jpg');

type Props = {
  /** Taller than the visible body on purpose, so the screen scrolls. */
  heroHeight: number;
  /** Photo left below the fold; the headline is lifted by the same amount. */
  photoTail: number;
  /** Height of the visible middle band, so the rail fits the fold like the mock. */
  visibleHeight: number;
  onBack: () => void;
};

/** Screen 2's content: the story card. */
export function StoryBody({ heroHeight, photoTail, visibleHeight, onBack }: Props) {
  // Rail geometry follows the mock: starts a fifth of the way down, runs most of the card.
  const railBase = visibleHeight > 0 ? visibleHeight : heroHeight;
  const railTop = Math.round(railBase * 0.18);
  const railHeight = Math.round(railBase * 0.68);

  return (
    <ImageBackground
      source={HERO}
      style={[styles.hero, { height: heroHeight }]}
      imageStyle={styles.heroImage}
      resizeMode="cover"
    >
      <View style={styles.heroRow}>
        <View style={styles.content}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={onBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <MaterialCommunityIcons name="chevron-left" size={24} color={theme.colors.onWarm} />
          </Pressable>

          <View style={styles.contentSpacer} />

          <LinearGradient
            colors={['rgba(4, 6, 8, 0)', 'rgba(4, 6, 8, 0.35)', 'rgba(4, 6, 8, 0.8)']}
            locations={[0, 0.5, 1]}
            style={[styles.overlay, { paddingBottom: 22 + photoTail }]}
          >
            <Text style={styles.headline}>
              Creating{'\n'}energy{'\n'}
              <Text style={styles.underlined}>hurricanes in</Text>
              {'\n'}
              <Text style={styles.underlined}>the</Text>
              {'\n'}environment.
            </Text>
          </LinearGradient>
        </View>

        <View style={[styles.railWrap, { paddingTop: railTop }]}>
          <View style={[styles.rail, { height: railHeight }]}>
            <View style={styles.railFill} />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginHorizontal: theme.space['4xl'],
    borderRadius: theme.radius['3xl'],
    overflow: 'hidden',
  },
  heroImage: {
    borderRadius: theme.radius['3xl'],
  },
  heroRow: {
    flex: 1,
    flexDirection: 'row',
  },
  content: {
    flex: 1,
    paddingTop: 18,
    paddingLeft: 18,
  },
  contentSpacer: {
    flex: 1,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.warm,
  },
  pressed: {
    opacity: 0.7,
  },
  overlay: {
    marginRight: -1,
    paddingTop: 40,
    paddingRight: 10,
    paddingLeft: 0,
    justifyContent: 'flex-end',
  },
  headline: {
    ...theme.type.display,
    color: theme.colors.text,
  },
  underlined: {
    textDecorationLine: 'underline',
    textDecorationColor: 'rgba(255, 255, 255, 0.75)',
  },
  railWrap: {
    width: 16,
    alignItems: 'center',
    paddingRight: theme.space.sm,
  },
  rail: {
    width: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    overflow: 'hidden',
  },
  railFill: {
    height: 42,
    backgroundColor: theme.colors.text,
    borderRadius: 1,
  },
});
