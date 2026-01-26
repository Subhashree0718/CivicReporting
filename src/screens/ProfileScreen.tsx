import React, { useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, Switch, StyleSheet } from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";

// 🎨 Theme colors
export const COLORS = {
  bluePrimary: "#3b82f6",
  blueAccent: "#18bbe0",
  blueDark: "#1d4ed8",
  blueLight: "#2563eb",
  white: "#ffffff",
};

interface StatCardProps {
  icon: JSX.Element;
  label: string;
  value: number;
}

interface ToggleItemProps {
  icon: JSX.Element;
  label: string;
  value: boolean;
  onChange: (val: boolean) => void;
}

// ---------- Components ----------
function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <View style={styles.statCard}>
      <View style={{ marginBottom: 6 }}>{icon}</View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ToggleItem({ icon, label, value, onChange }: ToggleItemProps) {
  return (
    <View style={styles.toggleItem}>
      <View style={styles.toggleLabel}>
        {icon}
        <Text style={{ fontSize: 14 }}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: "#d1d5db", true: COLORS.bluePrimary }}
        thumbColor={COLORS.white}
      />
    </View>
  );
}

// ---------- Main Profile Page ----------
export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const userInfo = {
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    ward: "Ward 12",
    taluk: "Central Taluk",
    district: "Downtown District",
    issuesReported: 24,
    issuesResolved: 18,
    communityPoints: 156,
    streak: 12,
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      console.log("Logged out");
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: darkMode ? "#0f172a" : "#f9fafb" }]}>
      {/* Profile Header */}
      <View style={[styles.header, { backgroundColor: darkMode ? COLORS.blueDark : COLORS.bluePrimary }]}>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" }}
          style={styles.profileImage}
        />
        <Text style={styles.userName}>{userInfo.name}</Text>
        <Text style={styles.userInfo}>{userInfo.email}</Text>
        <Text style={styles.userInfo}>{userInfo.phone}</Text>
        <Text style={styles.userLocation}>{`${userInfo.ward}, ${userInfo.taluk}, ${userInfo.district}`}</Text>
      </View>

      {/* Quick Stats */}
      <View style={{ padding: 20 }}>
        <View style={styles.statsGrid}>
          <StatCard
            icon={<MaterialIcons name="assignment" size={24} color={COLORS.bluePrimary} />}
            label="Issues Reported"
            value={userInfo.issuesReported}
          />
          <StatCard
            icon={<MaterialIcons name="check-circle" size={24} color="#10b981" />}
            label="Resolved"
            value={userInfo.issuesResolved}
          />
          <StatCard
            icon={<MaterialIcons name="stars" size={24} color="#f59e0b" />}
            label="Points"
            value={userInfo.communityPoints}
          />
          <StatCard
            icon={<MaterialIcons name="local-fire-department" size={24} color="#ef4444" />}
            label="Streak"
            value={userInfo.streak}
          />
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.settings}>
        <Text style={styles.settingsTitle}>Preferences</Text>
        <ToggleItem
          icon={<Feather name="bell" size={18} color={COLORS.bluePrimary} />}
          label="Notifications"
          value={notificationsEnabled}
          onChange={setNotificationsEnabled}
        />
        <ToggleItem
          icon={<Feather name="map-pin" size={18} color={COLORS.bluePrimary} />}
          label="Location"
          value={locationEnabled}
          onChange={setLocationEnabled}
        />
        <ToggleItem
          icon={<Feather name="moon" size={18} color={COLORS.bluePrimary} />}
          label="Dark Mode"
          value={darkMode}
          onChange={setDarkMode}
        />
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <MaterialIcons name="logout" size={20} color={COLORS.white} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
    borderWidth: 4,
    borderColor: COLORS.white,
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.white,
    marginBottom: 4,
  },
  userInfo: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 2,
  },
  userLocation: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  statCard: {
    width: "48%",
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  settings: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  toggleItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  toggleLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.blueDark,
    padding: 14,
    borderRadius: 12,
    gap: 8,
    marginHorizontal: 16,
  },
  logoutText: {
    color: COLORS.white,
    fontWeight: "600",
  },
});
