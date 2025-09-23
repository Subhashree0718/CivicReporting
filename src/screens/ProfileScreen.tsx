// // import React, { useState } from "react";
// // import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert, ProgressBarAndroid, Platform } from "react-native";
// // import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

// // export default function ProfileScreen() {
// //   const citizen = {
// //     name: "Subha B.",
// //     phone: "+91 98765 43210",
// //     aadhaar: "XXXX-XXXX-XXXX",
// //     reportsSubmitted: 12,
// //     feedbackGiven: 5,
// //     complaintsResolved: 9,
// //     complaintLevel: "Gold", // Badge based on complaints
// //   };

// //   const [isDarkMode, setIsDarkMode] = useState(false);
// //   const [language, setLanguage] = useState("English");
// //   const [notifications, setNotifications] = useState(true);

// //   const handleLogout = () => {
// //     Alert.alert("Logout", "Are you sure you want to logout?", [
// //       { text: "Cancel", style: "cancel" },
// //       { text: "Logout", style: "destructive", onPress: () => alert("Logged out successfully!") },
// //     ]);
// //   };

// //   const getBadgeColor = () => {
// //     switch (citizen.complaintLevel) {
// //       case "Bronze": return "#cd7f32";
// //       case "Silver": return "#C0C0C0";
// //       case "Gold": return "#FFD700";
// //       case "Platinum": return "#E5E4E2";
// //       default: return "#ccc";
// //     }
// //   };

// //   return (
// //     <ScrollView contentContainerStyle={[styles.container, { backgroundColor: isDarkMode ? "#121212" : "#f2f2f2" }]}>
      
// //       {/* Profile Card */}
// //       <View style={[styles.card, { backgroundColor: isDarkMode ? "#1e1e1e" : "#fff" }]}>
// //         <View style={styles.profileHeader}>
// //           <FontAwesome5 name="user-circle" size={70} color={isDarkMode ? "#fff" : "#004aad"} />
// //           <View style={{ marginLeft: 15 }}>
// //             <Text style={[styles.name, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.name}</Text>
// //             <View style={styles.badge}>
// //               <Text style={{ color: "#fff", fontWeight: "bold" }}>{citizen.complaintLevel}</Text>
// //             </View>
// //           </View>
// //         </View>

// //         {/* Profile Info */}
// //         <View style={styles.infoRow}>
// //           <Ionicons name="call-outline" size={20} color={isDarkMode ? "#fff" : "#004aad"} />
// //           <Text style={[styles.infoText, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.phone}</Text>
// //         </View>
// //         <View style={styles.infoRow}>
// //           <MaterialIcons name="fingerprint" size={20} color={isDarkMode ? "#fff" : "#004aad"} />
// //           <Text style={[styles.infoText, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.aadhaar}</Text>
// //         </View>

// //         {/* Analytics */}
// //         <View style={{ marginTop: 20 }}>
// //           <Text style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#004aad" }]}>Analytics</Text>

// //           <View style={styles.analyticsRow}>
// //             <Text style={[styles.analyticsLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Reports Submitted</Text>
// //             <Text style={[styles.analyticsValue, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.reportsSubmitted}</Text>
// //           </View>

// //           <View style={styles.analyticsRow}>
// //             <Text style={[styles.analyticsLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Resolved Complaints</Text>
// //             <Text style={[styles.analyticsValue, { color: isDarkMode ? "#fff" : "#004aad" }]}>{citizen.complaintsResolved}</Text>
// //           </View>

// //           <Text style={[styles.progressLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Resolution Progress</Text>
// //           {Platform.OS === "android" ? (
// //             <ProgressBarAndroid
// //               styleAttr="Horizontal"
// //               indeterminate={false}
// //               progress={citizen.reportsSubmitted ? citizen.complaintsResolved / citizen.reportsSubmitted : 0}
// //               color="#004aad"
// //               style={{ height: 10, borderRadius: 5, marginBottom: 10 }}
// //             />
// //           ) : (
// //             <View style={[styles.progressBar, { width: `${(citizen.complaintsResolved / citizen.reportsSubmitted) * 100}%`, backgroundColor: "#004aad" }]} />
// //           )}
// //         </View>
// //       </View>

// //       {/* Settings */}
// //       <View style={[styles.card, { backgroundColor: isDarkMode ? "#1e1e1e" : "#fff", marginTop: 20 }]}>
// //         <Text style={[styles.sectionTitle, { color: isDarkMode ? "#fff" : "#004aad" }]}>Settings</Text>

// //         <View style={styles.settingRow}>
// //           <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Dark Mode</Text>
// //           <Switch value={isDarkMode} onValueChange={setIsDarkMode} />
// //         </View>

// //         <TouchableOpacity
// //           style={styles.settingRow}
// //           onPress={() => setLanguage(language === "English" ? "தமிழ்" : "English")}
// //         >
// //           <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Language</Text>
// //           <Text style={[styles.settingValue, { color: isDarkMode ? "#fff" : "#555" }]}>{language}</Text>
// //         </TouchableOpacity>

// //         <View style={styles.settingRow}>
// //           <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>Notifications</Text>
// //           <Switch value={notifications} onValueChange={setNotifications} />
// //         </View>

// //         <View style={styles.settingRow}>
// //           <Text style={[styles.settingLabel, { color: isDarkMode ? "#fff" : "#222" }]}>App Version</Text>
// //           <Text style={[styles.settingValue, { color: isDarkMode ? "#fff" : "#555" }]}>v1.0.0</Text>
// //         </View>
// //       </View>

// //       {/* Logout */}
// //       <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: "#f44336" }]} onPress={handleLogout}>
// //         <Text style={styles.logoutText}>Logout</Text>
// //       </TouchableOpacity>
// //     </ScrollView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { padding: 20, flexGrow: 1, alignItems: "center" },
// //   card: {
// //     width: "100%",
// //     borderRadius: 20,
// //     padding: 20,
// //     shadowColor: "#000",
// //     shadowOpacity: 0.1,
// //     shadowRadius: 10,
// //     elevation: 5,
// //   },
// //   profileHeader: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
// //   name: { fontSize: 22, fontWeight: "bold" },
// //   badge: { marginTop: 5, backgroundColor: "#FFD700", paddingHorizontal: 10, paddingVertical: 3, borderRadius: 15, alignSelf: "flex-start" },
// //   infoRow: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
// //   infoText: { marginLeft: 10, fontSize: 16 },
// //   sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
// //   analyticsRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 5 },
// //   analyticsLabel: { fontSize: 16 },
// //   analyticsValue: { fontSize: 16, fontWeight: "bold" },
// //   progressLabel: { fontSize: 14, marginTop: 10 },
// //   progressBar: { height: 10, borderRadius: 5, marginBottom: 10 },
// //   settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 12 },
// //   settingLabel: { fontSize: 16 },
// //   settingValue: { fontSize: 16 },
// //   logoutBtn: { padding: 15, borderRadius: 10, marginTop: 30, width: "100%", alignItems: "center" },
// //   logoutText: { color: "white", fontWeight: "bold", fontSize: 16 },
// // });
// import React, { useState } from "react";
// import { View, Text, Image, ScrollView, TouchableOpacity, Switch, StyleSheet } from "react-native";
// import { Feather, MaterialIcons } from "@expo/vector-icons";

// // 🎨 Theme colors
// export const COLORS = {
//   bluePrimary: "#3b82f6",
//   blueAccent: "#18bbe0",
//   blueDark: "#1d4ed8",
//   blueLight: "#2563eb",
//   white: "#ffffff",
// };

// interface StatCardProps {
//   icon: JSX.Element;
//   label: string;
//   value: number;
// }

// interface ToggleItemProps {
//   icon: JSX.Element;
//   label: string;
//   value: boolean;
//   onChange: (val: boolean) => void;
// }

// // ---------- Components ----------
// function StatCard({ icon, label, value }: StatCardProps) {
//   return (
//     <View style={styles.statCard}>
//       <View style={{ marginBottom: 6 }}>{icon}</View>
//       <Text style={styles.statValue}>{value}</Text>
//       <Text style={styles.statLabel}>{label}</Text>
//     </View>
//   );
// }

// function ToggleItem({ icon, label, value, onChange }: ToggleItemProps) {
//   return (
//     <View style={styles.toggleItem}>
//       <View style={styles.toggleLabel}>
//         {icon}
//         <Text style={{ fontSize: 14 }}>{label}</Text>
//       </View>
//       <Switch
//         value={value}
//         onValueChange={onChange}
//         trackColor={{ false: "#d1d5db", true: COLORS.bluePrimary }}
//         thumbColor={COLORS.white}
//       />
//     </View>
//   );
// }

// // ---------- Main Profile Page ----------
// export default function ProfilePage() {
//   const [notificationsEnabled, setNotificationsEnabled] = useState(true);
//   const [locationEnabled, setLocationEnabled] = useState(true);
//   const [darkMode, setDarkMode] = useState(false);

//   const userInfo = {
//     name: "Alex Johnson",
//     email: "alex.johnson@email.com",
//     phone: "+1 (555) 123-4567",
//     ward: "Ward 12",
//     taluk: "Central Taluk",
//     district: "Downtown District",
//     issuesReported: 24,
//     issuesResolved: 18,
//     communityPoints: 156,
//     streak: 12,
//   };

//   const handleLogout = () => {
//     if (confirm("Are you sure you want to logout?")) {
//       console.log("Logged out");
//     }
//   };

//   return (
//     <ScrollView style={[styles.container, { backgroundColor: darkMode ? "#0f172a" : "#f9fafb" }]}>
//       {/* Profile Header */}
//       <View style={[styles.header, { backgroundColor: darkMode ? COLORS.blueDark : COLORS.bluePrimary }]}>
//         <Image
//           source={{ uri: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" }}
//           style={styles.profileImage}
//         />
//         <Text style={styles.userName}>{userInfo.name}</Text>
//         <Text style={styles.userInfo}>{userInfo.email}</Text>
//         <Text style={styles.userInfo}>{userInfo.phone}</Text>
//         <Text style={styles.userLocation}>{`${userInfo.ward}, ${userInfo.taluk}, ${userInfo.district}`}</Text>
//       </View>

//       {/* Quick Stats */}
//       <View style={{ padding: 20 }}>
//         <View style={styles.statsGrid}>
//           <StatCard
//             icon={<Feather name="alert-triangle" size={22} color={COLORS.blueAccent} />}
//             label="Issues Reported"
//             value={userInfo.issuesReported}
//           />
//           <StatCard
//             icon={<Feather name="check-circle" size={22} color={COLORS.blueLight} />}
//             label="Issues Resolved"
//             value={userInfo.issuesResolved}
//           />
//           <StatCard
//             icon={<Feather name="star" size={22} color={COLORS.bluePrimary} />}
//             label="Community Points"
//             value={userInfo.communityPoints}
//           />
//           <StatCard
//             icon={<Feather name="zap" size={22} color={COLORS.blueDark} />}
//             label="Day Streak"
//             value={userInfo.streak}
//           />
//         </View>
//       </View>

//       {/* Settings */}
//       <View style={[styles.settings, { backgroundColor: darkMode ? "#1e293b" : COLORS.white }]}>
//         <Text style={styles.settingsTitle}>Settings</Text>
//         <ToggleItem
//           icon={<Feather name="bell" size={20} color={COLORS.bluePrimary} />}
//           label="Notifications"
//           value={notificationsEnabled}
//           onChange={setNotificationsEnabled}
//         />
//         <ToggleItem
//           icon={<Feather name="map-pin" size={20} color={COLORS.blueAccent} />}
//           label="Location Access"
//           value={locationEnabled}
//           onChange={setLocationEnabled}
//         />
//         <ToggleItem
//           icon={<Feather name="moon" size={20} color={COLORS.blueDark} />}
//           label="Dark Mode"
//           value={darkMode}
//           onChange={setDarkMode}
//         />
//       </View>

//       {/* Logout */}
//       <View style={{ margin: 16 }}>
//         <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
//           <MaterialIcons name="logout" size={20} color={COLORS.white} />
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// // ---------- Styles ----------
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   header: {
//     paddingVertical: 32,
//     paddingHorizontal: 20,
//     alignItems: "center",
//     borderBottomLeftRadius: 24,
//     borderBottomRightRadius: 24,
//   },
//   profileImage: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     borderWidth: 3,
//     borderColor: COLORS.white,
//     marginBottom: 12,
//   },
//   userName: { fontSize: 22, fontWeight: "bold", marginBottom: 4, color: COLORS.white },
//   userInfo: { fontSize: 14, opacity: 0.9, color: COLORS.white },
//   userLocation: { fontSize: 14, marginTop: 8, color: COLORS.white },
//   statsGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   statCard: {
//     flex: 1,
//     minWidth: 140,
//     backgroundColor: COLORS.white,
//     borderRadius: 12,
//     padding: 16,
//     alignItems: "center",
//     marginBottom: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   statValue: { fontSize: 20, fontWeight: "bold" },
//   statLabel: { fontSize: 12, color: "#6B7280" },
//   settings: {
//     marginHorizontal: 16,
//     marginBottom: 16,
//     borderRadius: 16,
//     padding: 20,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   settingsTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
//   toggleItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
//   toggleLabel: { flexDirection: "row", alignItems: "center", gap: 10 },
//   logoutButton: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: COLORS.blueDark,
//     padding: 14,
//     borderRadius: 12,
//     gap: 8,
//   },
//   logoutText: { color: COLORS.white, fontWeight: "600", marginLeft: 6 },
// });
