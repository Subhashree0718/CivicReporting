import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

// Types
type Issue = {
  id: string;
  title: string;
  location: string;
  priority: "Low" | "Medium" | "High";
  status: "Resolved" | "In Progress" | "Pending";
  date: string;
  image: any; // local image require
};

type Stats = {
  total: number;
  resolved: number;
  inProgress: number;
  pending: number;
};

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [stats] = useState<Stats>({
    total: 47,
    resolved: 32,
    inProgress: 3,
    pending: 12,
  });

  useEffect(() => {
    setIssues([
      {
        id: "1",
        title: "Street Light Not Working",
        location: "MG Road, Sector 14",
        priority: "Medium",
        status: "In Progress",
        date: "2 days ago",
        image: require("../assets/Streetlight.jpg"), // make sure the file exists here
      },
      {
        id: "2",
        title: "Pothole on Main Road",
        location: "Central Avenue",
        priority: "High",
        status: "Resolved",
        date: "5 days ago",
        image: require("../assets/pothole.jpg"),
      },
      {
        id: "3",
        title: "Garbage Collection Missed",
        location: "Residential Complex A",
        priority: "Low",
        status: "Pending",
        date: "1 day ago",
        image: require("../assets/garbage.jpg"),
      },
    ]);
  }, []);

  const priorityStyles: Record<Issue["priority"], object> = {
    Low: styles.low,
    Medium: styles.medium,
    High: styles.high,
  };

  const renderIssue = ({ item }: { item: Issue }) => (
    <TouchableOpacity
      style={styles.issueCard}
      onPress={() => navigation.navigate("TrackProgressScreen", { issue: item })}
    >
      <Image source={item.image} style={styles.issueImage} />
      <View style={styles.issueContent}>
        <Text style={styles.issueTitle}>{item.title}</Text>
        <Text style={styles.issueLocation}>{item.location}</Text>
        <View style={styles.issueFooter}>
          <Text style={[styles.priority, priorityStyles[item.priority]]}>
            {item.priority}
          </Text>
          <Text
            style={[
              styles.status,
              item.status === "Resolved"
                ? styles.resolved
                : item.status === "In Progress"
                ? styles.inProgress
                : styles.pending,
            ]}
          >
            {item.status}
          </Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#1a73e8", "#4285f4"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.greeting}>Good Morning,</Text>
        <Text style={styles.username}>Subha</Text>

        <TouchableOpacity
          style={styles.bell}
          onPress={() => navigation.navigate("Notifications")}
        >
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.draftsBtn}
          onPress={() => navigation.navigate("Off")}
        >
          <Ionicons name="document-text-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      <TouchableOpacity
        style={styles.reportBtn}
        onPress={() => navigation.navigate("Report")}
      >
        <Ionicons name="add-circle-outline" size={24} color="#fff" />
        <Text style={styles.reportText}>Report Issue</Text>
      </TouchableOpacity>

      <View style={styles.statsContainer}>
  <View style={[styles.statCard, { backgroundColor: "#e3f2fd", flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }]}>
    <Ionicons name="stats-chart" size={28} color="#1e88e5" style={{ marginRight: 8 }} />
    <View>
      <Text style={styles.statNumber}>{stats.total}</Text>
      <Text style={styles.statLabel}>Total Reports</Text>
    </View>
  </View>
  <View style={[styles.statCard, { backgroundColor: "#e8f5e9", flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }]}>
    <Ionicons name="checkmark-done-circle-outline" size={28} color="#43a047" style={{ marginRight: 8 }} />
    <View>
      <Text style={styles.statNumber}>{stats.resolved}</Text>
      <Text style={styles.statLabel}>Resolved</Text>
    </View>
  </View>
  <View style={[styles.statCard, { backgroundColor: "#fff8e1", flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }]}>
    <Ionicons name="time-outline" size={28} color="#f9a825" style={{ marginRight: 8 }} />
    <View>
      <Text style={styles.statNumber}>{stats.inProgress}</Text>
      <Text style={styles.statLabel}>In Progress</Text>
    </View>
  </View>
  <View style={[styles.statCard, { backgroundColor: "#ffebee", flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }]}>
    <Ionicons name="alert-circle-outline" size={28} color="#e53935" style={{ marginRight: 8 }} />
    <View>
      <Text style={styles.statNumber}>{stats.pending}</Text>
      <Text style={styles.statLabel}>Pending</Text>
    </View>
  </View>
</View>


      <View style={styles.reportsHeader}>
        <Text style={styles.sectionTitle}>Recent Reports</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("AllReportsScreen")}
        >
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={issues}
        keyExtractor={(item) => item.id}
        renderItem={renderIssue}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fbff" },
  header: {
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: "relative",
  },
  greeting: { fontSize: 16, color: "#fff", marginBottom: 5 },
  username: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  bell: { position: "absolute", right: 60, top: 60 },
  draftsBtn: { position: "absolute", right: 20, top: 60 },
  reportBtn: {
    backgroundColor: "#e53935",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  reportText: { color: "#fff", fontWeight: "bold", fontSize: 16, marginLeft: 8 },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 15,
  },
  statCard: {
    width: "47%",
    height: 100,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: { fontSize: 22, fontWeight: "bold", color: "#333" },
  statLabel: { fontSize: 13, color: "#555", marginTop: 5 },
  reportsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 5,
  },
  sectionTitle: { fontSize: 17, fontWeight: "bold", color: "#222" },
  seeAll: { color: "#1a73e8", fontWeight: "600" },
  issueCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  issueImage: { width: 70, height: 70, borderRadius: 8, marginRight: 10 },
  issueContent: { flex: 1 },
  issueTitle: { fontSize: 15, fontWeight: "600", color: "#222" },
  issueLocation: { fontSize: 13, color: "#666", marginVertical: 2 },
  issueFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    alignItems: "center",
  },
  priority: {
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  low: { backgroundColor: "#e1f5fe", color: "#0277bd" },
  medium: { backgroundColor: "#fff3e0", color: "#ef6c00" },
  high: { backgroundColor: "#ffebee", color: "#c62828" },
  status: {
    fontSize: 12,
    fontWeight: "bold",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  resolved: { backgroundColor: "#e8f5e9", color: "#2e7d32" },
  inProgress: { backgroundColor: "#fff8e1", color: "#f9a825" },
  pending: { backgroundColor: "#ffebee", color: "#c62828" },
  date: { fontSize: 12, color: "#888" },
});
