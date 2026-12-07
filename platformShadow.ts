import { Platform, type ViewStyle } from 'react-native';

/**
 * One card shadow, expressed in both platform APIs:
 * iOS draws it from `shadow*` props, Android from a single `elevation` value.
 * Elevation only paints a shadow on a view with an opaque background.
 */
export function platformShadow(): ViewStyle {
  return (
    Platform.select<ViewStyle>({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.18,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
      // Web is neither iOS nor Android; boxShadow keeps the browser preview honest.
      default: {
        boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.18)',
      },
    }) ?? {}
  );
}
