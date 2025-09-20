import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import ReportScreen from "../screens/ReportScreen";
import DraftsScreen from "../screens/DraftsScreen";
import VoicebotScreen from "../screens/VoicebotScreen";
import ProfileScreen from "../screens/ProfileScreen";
import ReportDetailScreen from "../screens/ReportDetailScreen";
import FeedbackScreen from "../screens/FeedbackScreen";
import TrackProgressScreen from "../screens/TrackProgressScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import Offline from "../screens/Offline";
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function CitizenTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#004aad",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: { backgroundColor: "white" },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";
          if (route.name === "Home") iconName = "home";
          else if (route.name === "Report") iconName = "camera";
          else if (route.name === "Drafts") iconName = "document-text";
          else if (route.name === "Voicebot") iconName = "chatbubble";
          else if (route.name === "Profile") iconName = "person";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Report" component={ReportScreen} />
      <Tab.Screen name="NearBy Issues" component={DraftsScreen} />
      

      <Tab.Screen name="Voicebot" component={VoicebotScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="CitizenTabs" component={CitizenTabs} />
      <Stack.Screen name="ReportDetail" component={ReportDetailScreen} />
      <Stack.Screen name="Feedback" component={FeedbackScreen} />
      <Stack.Screen name="TrackProgressScreen" component={TrackProgressScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Drafts" component={DraftsScreen} />
      <Stack.Screen name="Off" component={Offline}/>
    </Stack.Navigator>
  );
}
