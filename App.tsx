// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { AppProvider } from "./src/context/AppContext";
// import AppNavigator from "./src/navigation/AppNavigator";
// import { StatusBar } from "expo-status-bar";

// export default function App() {
//   return (
//     <AppProvider>
//       <NavigationContainer>
//         <StatusBar style="light" />
//         <AppNavigator />
//       </NavigationContainer>
//     </AppProvider>
//   );
// }

import React from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { AppProvider } from "./src/context/AppContext";
import AppNavigator from "./src/navigation/AppNavigator";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ThemeProvider } from "./src/context/ThemeContext"; // import your ThemeProvider

export default function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <SafeAreaProvider>
          <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
            <NavigationContainer>
              <StatusBar style="light" />
              <AppNavigator />
            </NavigationContainer>
          </SafeAreaView>
        </SafeAreaProvider>
      </ThemeProvider>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f2f8ff", // default light background
  },
});
