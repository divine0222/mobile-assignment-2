import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Screen from './Screen';

/** Single-task app: the back button is part of the design, so it stays inert here. */
const noop = () => {};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Screen onBack={noop} />
    </SafeAreaProvider>
  );
}
