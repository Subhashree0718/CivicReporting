import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const citizen = {
    name: "Subha B.",
    phone: "+91 98765 43210",
    aadhaar: "XXXX-XXXX-XXXX",
    reportsSubmitted: 12,
    feedbackGiven: 5,
  };

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => alert("Logged out successfully!") },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#f2f2f2" }]}>
      <View style={[styles.card, { backgroundColor: isDarkMode ? "#1e1e1e" : "white" }]}>
        {/* Citizen Info */}
        <Text style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#004aad" }]}>Profile Info</Text>
        <Text style={styles.label}>Name</Text>
        <Text style={[styles.value, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.name}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={[styles.value, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.phone}</Text>

        <Text style={styles.label}>Aadhaar</Text>
        <Text style={[styles.value, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.aadhaar}</Text>

        <Text style={styles.label}>Reports Submitted</Text>
        <Text style={[styles.value, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.reportsSubmitted}</Text>

        <Text style={styles.label}>Feedback Given</Text>
        <Text style={[styles.value, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.feedbackGiven}</Text>
      </View>

      {/* Settings */}
      <View style={[styles.card, { backgroundColor: isDarkMode ? "#1e1e1e" : "white", marginTop: 20 }]}>
        <Text style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#004aad" }]}>Settings</Text>

        {/* Theme Toggle */}
        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Dark Mode</Text>
          <Switch value={isDarkMode} onValueChange={setIsDarkMode} />
        </View>

        {/* Language Selection */}
        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => setLanguage(language === "English" ? "தமிழ்" : "English")}
        >
          <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Language</Text>
          <Text style={[styles.settingValue, { color: isDarkMode ? "#fff" : "#555" }]}>{language}</Text>
        </TouchableOpacity>

        {/* Notifications Toggle */}
        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>

        {/* App Version */}
        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>App Version</Text>
          <Text style={[styles.settingValue, { color: isDarkMode ? "#fff" : "#555" }]}>v1.0.0</Text>
        </View>
      </View>

      {/* Logout */}
      <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: "#f44336" }]} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flexGrow: 1, alignItems: "center" },
  card: {
    width: "100%",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  label: { fontSize: 14, color: "#888", marginTop: 10 },
  value: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 12 },
  settingLabel: { fontSize: 16 },
  settingValue: { fontSize: 16 },
  logoutBtn: { padding: 15, borderRadius: 10, marginTop: 30, width: "100%", alignItems: "center" },
  logoutText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
