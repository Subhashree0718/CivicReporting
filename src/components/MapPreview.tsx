import React from "react";
import { View, StyleSheet, Dimensions, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapPreviewScreen({ route }: any) {
  const { latitude = 13.0827, longitude = 80.2707 } = route.params || {};

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker coordinate={{ latitude, longitude }} title="Reported Issue" />
      </MapView>
      <View style={styles.info}>
        <Text style={styles.label}>Issue Location</Text>
        <Text style={styles.value}>{latitude.toFixed(5)}, {longitude.toFixed(5)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: Dimensions.get("window").width, height: "80%" },
  info: { padding: 15, backgroundColor: "white" },
  label: { fontSize: 14, color: "#888" },
  value: { fontSize: 16, color: "#004aad", fontWeight: "bold" },
});
