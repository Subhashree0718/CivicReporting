import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

type Issue = {
  id: string;
  title: string;
  location: string;
  priority: "Low" | "Medium" | "High";
  status: "Resolved" | "In Progress" | "Pending";
  distance: string;
  image: string | ImageSourcePropType;
  upvotes: number;
};

export default function NearbyIssuesScreen() {
  const navigation = useNavigation<any>();
  const [nearbyIssues, setNearbyIssues] = useState<Issue[]>([]);

  useEffect(() => {
    setNearbyIssues([
      {
        id: "1",
        title: "Street Light Not Working",
        location: "MG Road, Sector 14",
        priority: "Medium",
        status: "In Progress",
        distance: "300m away",
        image: "https://via.placeholder.com/200x200?text=Streetlight",
        upvotes: 5,
      },
      {
        id: "2",
        title: "Pothole on Main Road",
        location: "Central Avenue",
        priority: "High",
        status: "Resolved",
        distance: "500m away",
        image: "https://via.placeholder.com/200x200?text=Pothole",
        upvotes: 12,
      },
      {
        id: "3",
        title: "Garbage Collection Missed",
        location: "Residential Complex A",
        priority: "Low",
        status: "Pending",
        distance: "700m away",
        image: "https://via.placeholder.com/200x200?text=Garbage",
        upvotes: 3,
      },
      {
        id: "4",
        title: "Broken Bench in Park",
        location: "Community Park, Sector 5",
        priority: "Low",
        status: "Pending",
        distance: "200m away",
        image: "https://via.placeholder.com/200x200?text=Bench",
        upvotes: 2,
      },
      {
        id: "5",
        title: "Overflowing Drain",
        location: "Near City Library",
        priority: "High",
        status: "In Progress",
        distance: "450m away",
        image: "https://via.placeholder.com/200x200?text=Drain",
        upvotes: 8,
      },
      // {
      //   id: "6",
      //   title: "Graffiti on Wall",
      //   location: "Market Street, Block B",
      //   priority: "Medium",
      //   status: "Resolved",
      //   distance: "600m away",
      //   image: require("../assets/graffiti.jpg"),
      //   upvotes: 6,
      // },
      // {
      //   id: "7",
      //   title: "Water Leakage from Pole",
      //   location: "Sector 8, Main Road",
      //   priority: "High",
      //   status: "Pending",
      //   distance: "350m away",
      //   image: require("../assets/water.png"),
      //   upvotes: 7,
      // },
      // {
      //   id: "8",
      //   title: "Damaged Bus Stop",
      //   location: "Central Avenue Stop 3",
      //   priority: "Medium",
      //   status: "In Progress",
      //   distance: "400m away",
      //   image: require("../assets/bus-stop.png"),
      //   upvotes: 4,
      // },
      // {
      //   id: "9",
      //   title: "Fallen Tree Branch",
      //   location: "Green Avenue Park",
      //   priority: "Low",
      //   status: "Resolved",
      //   distance: "250m away",
      //   image: require("../assets/tree.png"),
      //   upvotes: 3,
      // },
      // {
      //   id: "10",
      //   title: "Street Sign Missing",
      //   location: "Sector 12 Junction",
      //   priority: "Medium",
      //   status: "Pending",
      //   distance: "500m away",
      //   image: require("../assets/street-sign.png"),
      //   upvotes: 1,
      // },
      // {
      //   id: "11",
      //   title: "Water Tank Overflow",
      //   location: "Sector 10, Near School",
      //   priority: "High",
      //   status: "In Progress",
      //   distance: "600m away",
      //   image: require("../assets/water.png"),
      //   upvotes: 9,
      // },
      // {
      //   id: "12",
      //   title: "Open Manhole",
      //   location: "Park Street, Block C",
      //   priority: "High",
      //   status: "Pending",
      //   distance: "350m away",
      //   image: require("../assets/manhole.png"),
      //   upvotes: 11,
      // },
    ]);
  }, []);


  const priorityStyles: Record<Issue["priority"], object> = {
    Low: styles.low,
    Medium: styles.medium,
    High: styles.high,
  };

  const handleUpvote = (id: string) => {
    setNearbyIssues((prev) =>
      prev.map((issue) =>
        issue.id === id ? { ...issue, upvotes: issue.upvotes + 1 } : issue
      )
    );
  };

  const renderIssue = ({ item }: { item: Issue }) => {
    const imageSource = typeof item.image === 'string' ? { uri: item.image } : item.image;
    return (
      <View style={styles.issueCard}>
        {/* Issue Image */}
        <Image source={imageSource} style={styles.issueImage} />

        {/* Issue Details */}
        <View style={styles.issueDetails}>
          <Text style={styles.issueTitle}>{item.title}</Text>
          <Text style={styles.issueLocation}>{item.location}</Text>

          <View style={styles.infoRow}>
            <View style={[styles.priority, priorityStyles[item.priority]]}>
              <Text style={styles.priorityText}>{item.priority}</Text>
            </View>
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
            <Text style={styles.distance}>{item.distance}</Text>
          </View>

          {/* Upvote Button */}
          <TouchableOpacity
            style={styles.upvoteBtn}
            onPress={() => handleUpvote(item.id)}
          >
            <Ionicons name="thumbs-up" size={16} color="#fff" />
            <Text style={styles.upvoteText}>{item.upvotes}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={["#1a73e8", "#4285f4"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={styles.headerTitle}>Nearby Issues</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      <FlatList
        data={nearbyIssues}
        keyExtractor={(item) => item.id}
        renderItem={renderIssue}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}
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
    position: "relative",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  backButton: { position: "absolute", left: 20, top: 60 },

  issueCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },

  issueImage: { width: "100%", height: 150 },

  issueDetails: { padding: 12 },
  issueTitle: { fontSize: 16, fontWeight: "600", color: "#222" },
  issueLocation: { fontSize: 14, color: "#666", marginVertical: 4 },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },

  distance: { fontSize: 12, color: "#1a73e8", fontWeight: "bold" },

  priority: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  priorityText: { fontSize: 12, fontWeight: "bold", color: "#fff" },
  low: { backgroundColor: "#4fc3f7" },
  medium: { backgroundColor: "#ffb74d" },
  high: { backgroundColor: "#e57373" },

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

  upvoteBtn: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a73e8",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  upvoteText: { color: "#fff", fontWeight: "bold", marginLeft: 6 },
});
