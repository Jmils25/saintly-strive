import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { tokens } from './src/theme/tokens';

/**
 * Placeholder shell. Confirms the app boots and the token theme is wired.
 * Real screens are built after the Figma design system settles (see docs/build-plan.md).
 */
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SAINTLY STRIVE</Text>
      <Text style={styles.subtitle}>Strive for Virtue. Live for Heaven.</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.color.bg.base,
    alignItems: 'center',
    justifyContent: 'center',
    padding: tokens.layout.gutter,
  },
  title: {
    color: tokens.color.brand.yellow,
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  subtitle: {
    color: tokens.color.text.secondary,
    fontSize: tokens.type.size.body,
    marginTop: tokens.space[3],
  },
});
