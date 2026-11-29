import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function ParkingMap({ records }) {
  // 1. 只筛出有经纬度的记录
  const validRecords = records.filter(item => item.location);

  // 2. 地图默认定位到最新一条停车记录；如果还没记录，默认定位在 Paisley
  const centerLat = validRecords.length > 0 ? validRecords[0].location.latitude : 55.8456;
  const centerLng = validRecords.length > 0 ? validRecords[0].location.longitude : -4.4236;

  // 3. 把每条记录整理成地图大头针需要的数据格式
  const markersData = validRecords.map(item => ({
    lat: item.location.latitude,
    lng: item.location.longitude,
    note: item.note || 'Parked Vehicle',
    time: item.time,
    status: item.status,
  }));

  // 4. 嵌入开源的 Leaflet 地图（使用免费 OpenStreetMap 数据，无需绑卡/API Key）
  const mapHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <style>
        html, body, #map { height: 100%; width: 100%; margin: 0; padding: 0; }
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        var map = L.map('map').setView([${centerLat}, ${centerLng}], 15);
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 19,
          attribution: 'Tiles &copy; Esri'
        }).addTo(map);

        var markers = ${JSON.stringify(markersData)};
        markers.forEach(function(m) {
          L.marker([m.lat, m.lng])
            .addTo(map)
            .bindPopup('<b>' + m.note + '</b><br>' + m.time + '<br>' + m.status);
        });
      </script>
    </body>
    </html>
  `;

  return (
    <View style={styles.mapContainer}>
      <WebView
        key={JSON.stringify(markersData)}
        originWhitelist={['*']}
        source={{ html: mapHtml, baseUrl: 'https://localhost' }}
        style={styles.webview}
        javaScriptEnabled={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mapContainer: { height: 220, width: '100%', backgroundColor: '#E0E0E0' },
  webview: { flex: 1 },
});