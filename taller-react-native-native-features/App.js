import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import CameraScreen from './screens/CameraScreen';
import LocationScreen from './screens/LocationScreen';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <CameraScreen />
      <LocationScreen />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
});