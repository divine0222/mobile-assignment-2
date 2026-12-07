import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from './theme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type Tab = {
  key: string;
  label: string;
  icon: IconName;
};

const TABS: Tab[] = [
  { key: 'home', label: 'Home', icon: 'monitor-dashboard' },
  { key: 'energy', label: 'Energy', icon: 'flash-outline' },
  { key: 'invest', label: 'Invest', icon: 'pine-tree' },
  { key: 'feed', label: 'Feed', icon: 'newspaper-variant-outline' },
];

/**
 * The fixed footer: four tabs, the active one marked by a dash on the bar's top edge.
 * Colours, spacing, sizes and type come from the shared theme.
 */
export function TaskTabBar() {
  const insets = useSafeAreaInsets();
  const [active, setActive] = useState('feed');
  // The mock marks the active tab only with the dash on the bar's top edge.
  const color = theme.colors.textDisabled;

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + theme.space.sm }]}>
      <View style={styles.row}>
        {TABS.map((tab) => {
          const selected = tab.key === active;

          return (
            <Pressable
              key={tab.key}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => setActive(tab.key)}
              style={styles.tab}
            >
              <View style={styles.indicatorSlot}>
                {selected ? <View style={styles.indicator} /> : null}
              </View>
              <MaterialCommunityIcons name={tab.icon} size={theme.size.iconLg} color={color} />
              <Text style={[styles.label, { color }]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.handle} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingTop: theme.space.sm,
    backgroundColor: theme.colors.background,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: theme.space.sm,
  },
  indicatorSlot: {
    height: theme.size.indicatorHeight,
    justifyContent: 'center',
  },
  indicator: {
    width: theme.size.indicatorWidth,
    height: theme.size.indicatorHeight,
    borderRadius: theme.radius.xs,
    backgroundColor: theme.colors.text,
  },
  label: {
    ...theme.type.micro,
  },
  handle: {
    alignSelf: 'center',
    width: theme.size.handleWidth,
    height: theme.size.handleHeight,
    marginTop: theme.space.xl,
    borderRadius: theme.radius.xs,
    backgroundColor: theme.colors.handle,
  },
});
