/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { FormBuilder } from './src/components/FormBuilder';
import { demoFormSchema } from './src/schemas';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const handleSubmit = async (values: Record<string, any>) => {
    console.log('Form submitted:', values);

    // Return a Promise that resolves after 3 seconds to test submitting state
    return new Promise<void>(resolve => {
      setTimeout(() => {
        console.log('Form submitted successfully');
        resolve(); // Resolve the promise to signal completion
      }, 3000); // 3 seconds for testing
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <FormBuilder schema={demoFormSchema} onSubmit={handleSubmit} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
