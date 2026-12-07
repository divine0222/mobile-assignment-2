import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { theme } from './theme';
import { platformShadow } from './platformShadow';

const GROWTH_ART = require('./assets/growth.jpg');

/**
 * The fixed header, lifted from screen 1: the investment card.
 * Pure Flexbox — a row of copy and art inside one rounded card, with a shadow that is
 * `shadow*` props on iOS and `elevation` on Android. Every value comes from the theme.
 */
export function InvestHeader() {
  return (
    <View style={styles.wrap}>
      {/* Task 3: the card itself carries the platform-correct shadow. */}
      <View style={[styles.investCard, platformShadow()]}>
        <View style={styles.investCopy}>
          <View style={styles.pill}>
            <MaterialCommunityIcons name="arrow-top-right" size={theme.size.iconSm} color={theme.colors.primary} />
            <Text style={styles.pillText}>5.04% aggregated increase</Text>
          </View>
          <Text style={styles.label}>Total investment</Text>
          <Text style={styles.amount}>$4,251.56</Text>
        </View>

        <Image source={GROWTH_ART} style={styles.art} resizeMode="cover" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: theme.space.xl,
    paddingBottom: theme.space.lg,
  },
  investCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.lg,
    height: theme.size.cardHeight,
    paddingHorizontal: theme.space['2xl'],
    borderRadius: theme.radius.xl,
    backgroundColor: theme.colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.borderAccent,
  },
  investCopy: {
    flex: 1,
    gap: theme.space.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: theme.space.xs,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xs,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primarySurface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.primaryBorder,
  },
  pillText: {
    ...theme.type.label,
    color: theme.colors.primary,
  },
  label: {
    ...theme.type.note,
    color: theme.colors.textMuted,
  },
  amount: {
    ...theme.type.amount,
    color: theme.colors.text,
  },
  art: {
    width: theme.size.thumb,
    height: theme.size.thumb,
    borderRadius: theme.radius.lg,
  },
});
