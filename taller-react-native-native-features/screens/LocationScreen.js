import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocation } from '../hooks/useLocation';
import * as Linking from 'expo-linking';

export default function LocationScreen() {
  const {
    location,
    permissionStatus,
    errorMsg,
    requestPermission,
    getLocation,
  } = useLocation();

  if (permissionStatus === 'granted') {
    return (
      <View style={styles.container}>
        <Button title="Obtener ubicación" onPress={getLocation} />
        {location && (
          <View style={styles.locationInfo}>
            <Text>Latitud: {location.coords.latitude}</Text>
            <Text>Longitud: {location.coords.longitude}</Text>
          </View>
        )}
        {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}
      </View>
    );
  }

  if (permissionStatus === 'denied' || permissionStatus === 'blocked') {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          Permiso de ubicación {permissionStatus === 'blocked' ? 'bloqueado' : 'denegado'}.
        </Text>
        <Button
          title={permissionStatus === 'blocked' ? 'Abrir ajustes' : 'Solicitar permiso'}
          onPress={permissionStatus === 'blocked' ? Linking.openSettings : requestPermission}
        />
      </View>
    );
  }

  // undetermined
  return (
    <View style={styles.container}>
      <Button title="Solicitar permiso de ubicación" onPress={requestPermission} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 20, alignItems: 'center' },
  message: { marginBottom: 10, color: 'red' },
  error: { color: 'orange' },
  locationInfo: { marginTop: 10, alignItems: 'center' },
});