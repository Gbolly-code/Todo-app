import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/context/ThemeContext';

export default function App() {
  useEffect(() => {
    if (__DEV__) {
      console.log('--- APP STARTUP ---');
    }
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <View style={{ flex: 1 }}>
          <AppNavigator />
        </View>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
