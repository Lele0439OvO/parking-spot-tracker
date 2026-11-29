import { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [note, setNote] = useState('');

  // Hardware API 1: GPS 定位
  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Permission Denied', 'Location permission is required.');
    let currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation.coords);
  };

  // Hardware API 2: 相机拍照
  const takePhoto = async () => {
    let { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') return Alert.alert('Permission Denied', 'Camera permission is required.');
    let result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  };

  // Create: 保存新记录到本地存储
  const saveRecord = async () => {
    if (!location && !photo) return Alert.alert('Notice', 'Please capture a GPS location or photo first.');
    const newRecord = {
      id: Date.now().toString(),
      time: new Date().toLocaleString(),
      note: note.trim(),
      location: location,
      photo: photo,
      status: '🚗 Parked',
    };
    const existingData = await AsyncStorage.getItem('parking_records');
    const dataArray = existingData ? JSON.parse(existingData) : [];
    dataArray.unshift(newRecord);
    await AsyncStorage.setItem('parking_records', JSON.stringify(dataArray));
    Alert.alert('Saved', 'Parking record saved successfully!');
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Optional note (e.g., Level 2, Pillar B4)"
        value={note}
        onChangeText={setNote}
      />

      <View style={styles.infoBox}>
        {location ? (
          <Text style={styles.successText}>
            📍 Lat: {location.latitude.toFixed(4)}   Lng: {location.longitude.toFixed(4)}
          </Text>
        ) : (
          <Text style={styles.text}>GPS location not captured yet...</Text>
        )}
      </View>

      {photo ? (
        <Image source={{ uri: photo }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.text}>No landmark photo taken yet...</Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.btn, styles.locBtn]} onPress={getLocation}>
          <Text style={styles.btnText}>📍 1. Get GPS Location</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.camBtn]} onPress={takePhoto}>
          <Text style={styles.btnText}>📸 2. Take Landmark Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.saveBtn]} onPress={saveRecord}>
          <Text style={styles.btnText}>💾 3. Save Parking Record</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: 'center', padding: 20, backgroundColor: '#EFEFEF' },
  input: { width: '100%', backgroundColor: '#FFF', padding: 14, borderRadius: 10, fontSize: 15, marginBottom: 15, elevation: 2 },
  infoBox: { padding: 15, backgroundColor: '#FFF', borderRadius: 10, width: '100%', alignItems: 'center', marginBottom: 15, elevation: 2 },
  text: { fontSize: 15, color: '#666' },
  successText: { fontSize: 15, color: '#4CAF50', fontWeight: 'bold' },
  image: { width: '100%', height: 240, borderRadius: 10, marginBottom: 20 },
  placeholder: { width: '100%', height: 240, backgroundColor: '#DDD', justifyContent: 'center', alignItems: 'center', borderRadius: 10, marginBottom: 20 },
  buttonContainer: { width: '100%', marginTop: 'auto', marginBottom: 10, gap: 12 },
  btn: { padding: 15, borderRadius: 8, alignItems: 'center', elevation: 2 },
  locBtn: { backgroundColor: '#00BCD4' },
  camBtn: { backgroundColor: '#3F51B5' },
  saveBtn: { backgroundColor: '#FF9800' },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});