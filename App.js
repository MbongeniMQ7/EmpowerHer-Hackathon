import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigatorSafe from './src/navigation/AppNavigatorSafe';

export default function App() {
  return (
    <AuthProvider>
      <View style={styles.container}>
        <AppNavigatorSafe />
        <StatusBar style="auto" />
      </View>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
