import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import ProgressTimeline from "../components/ProgressTimeline";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function ReportDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const issue = route.params?.issue;

  const stages = [
    { label: "Reported", completed: true },
    { label: "Assigned", completed: true },
    { label: "In Progress", completed: false },
    { label: "Resolved", completed: false },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>{issue?.title}</Text>
      {issue?.photo && <Image source={{ uri: issue.photo }} style={styles.image} />}
      <Text style={styles.desc}>{issue?.description}</Text>
      <Text style={styles.loc}>📍 {issue?.location}</Text>

      <Text style={styles.timelineHeader}>Progress Timeline</Text>
      <ProgressTimeline stages={stages} />

      <TouchableOpacity
        style={styles.feedbackButton}
        onPress={() => navigation.navigate("Feedback", { issue })}
        disabled={!stages[stages.length - 1].completed}
      >
        <Text style={styles.feedbackText}>Give Feedback</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f2f2f2",
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#004aad",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 15,
    marginBottom: 10,
  },
  desc: { fontSize: 16, color: "#555", marginBottom: 5 },
  loc: { fontSize: 14, color: "#888", marginBottom: 15 },
  timelineHeader: { fontSize: 18, fontWeight: "bold", color: "#004aad", marginTop: 10 },
  feedbackButton: {
    backgroundColor: "#004aad",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  feedbackText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
