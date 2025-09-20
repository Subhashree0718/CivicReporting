import React from "react";
import { View, Text, StyleSheet } from "react-native";

type TimelineProps = {
  stages: { label: string; completed: boolean }[];
};

export default function ProgressTimeline({ stages }: TimelineProps) {
  return (
    <View style={styles.container}>
      {stages.map((stage, idx) => (
        <View key={idx} style={styles.row}>
          <View
            style={[
              styles.circle,
              { backgroundColor: stage.completed ? "#004aad" : "#ccc" },
            ]}
          />
          <Text style={[styles.label, { color: stage.completed ? "#004aad" : "#555" }]}>
            {stage.label}
          </Text>
          {idx !== stages.length - 1 && <View style={styles.line} />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 20 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  circle: { width: 20, height: 20, borderRadius: 10, marginRight: 10 },
  label: { fontSize: 16, fontWeight: "500" },
  line: { height: 2, flex: 1, backgroundColor: "#ccc", marginLeft: 10 },
});
