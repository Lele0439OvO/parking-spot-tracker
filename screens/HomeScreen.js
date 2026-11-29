import { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Linking } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ParkingMap from '../components/ParkingMap';

export default function HomeScreen({ navigation }) {
  const [records, setRecords] = useState([]);

  // Read: 从本地存储读取所有记录
  const loadData = async () => {
    const storedData = await AsyncStorage.getItem('parking_records');
    if (storedData) setRecords(JSON.parse(storedData));
  };

  // 每次回到首页自动刷新数据
  useFocusEffect(useCallback(() => { loadData(); }, []));

  // Delete: 过滤掉指定 ID 的记录
  const deleteRecord = async (id) => {
    const newData = records.filter(item => item.id !== id);
    await AsyncStorage.setItem('parking_records', JSON.stringify(newData));
    setRecords(newData);
  };

  // Update: 把指定 ID 的状态改为已取车
  const updateRecord = async (id) => {
    const newData = records.map(item => {
      if (item.id === id) return { ...item, status: '✅ Retrieved' };
      return item;
    });
    await AsyncStorage.setItem('parking_records', JSON.stringify(newData));
    setRecords(newData);
  };

  // Extra API: 调用手机原生 Google Maps 导航找车
  const openNavigation = (lat, lng) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      {/* 顶部实时交互地图 */}
      <ParkingMap records={records} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.mainBtn} onPress={() => navigation.navigate('Add')}>
          <Text style={styles.mainBtnText}>➕ Record New Parking Spot</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={records}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.time}>{item.time}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>

            {item.note ? <Text style={styles.note}>📝 {item.note}</Text> : null}

            {item.location && (
              <Text style={styles.text}>
                📍 Lat: {item.location.latitude.toFixed(4)}   Lng: {item.location.longitude.toFixed(4)}
              </Text>
            )}

            {item.photo && <Image source={{ uri: item.photo }} style={styles.image} />}

            <View style={styles.actions}>
              {item.location && (
                <TouchableOpacity
                  style={[styles.actionBtn, styles.navBtn]}
                  onPress={() => openNavigation(item.location.latitude, item.location.longitude)}
                >
                  <Text style={styles.actionText}>🗺️ Navigate</Text>
                </TouchableOpacity>
              )}

              {item.status !== '✅ Retrieved' && (
                <TouchableOpacity
                  style={[styles.actionBtn, styles.updateBtn]}
                  onPress={() => updateRecord(item.id)}
                >
                  <Text style={styles.actionText}>Retrieved</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.actionBtn, styles.deleteBtn]}
                onPress={() => deleteRecord(item.id)}
              >
                <Text style={styles.actionText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No parking records yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EFEFEF' },
  header: { padding: 12, backgroundColor: '#FFF', elevation: 4, marginBottom: 10 },
  mainBtn: { backgroundColor: '#2196F3', padding: 14, borderRadius: 8, alignItems: 'center' },
  mainBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  card: { backgroundColor: '#FFF', padding: 15, marginHorizontal: 15, marginBottom: 15, borderRadius: 12, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  time: { fontSize: 13, fontWeight: 'bold', color: '#333' },
  status: { fontSize: 13, fontWeight: 'bold', color: '#FF9800' },
  note: { fontSize: 15, fontWeight: '600', color: '#222', marginBottom: 6 },
  text: { fontSize: 13, color: '#555', marginBottom: 10 },
  image: { width: '100%', height: 180, borderRadius: 8, marginBottom: 12 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  actionBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
  navBtn: { backgroundColor: '#1976D2' },
  updateBtn: { backgroundColor: '#4CAF50' },
  deleteBtn: { backgroundColor: '#F44336' },
  actionText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 15, color: '#999' },
});