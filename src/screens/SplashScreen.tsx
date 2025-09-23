// import React, { useEffect } from "react";
// import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
// import { useNavigation } from "@react-navigation/native";

// export default function SplashScreen() {
//   const navigation = useNavigation<any>();

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       navigation.replace("Login");
//     }, 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>CivicEye Citizen</Text>
//       <ActivityIndicator size="large" color="#004aad" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#004aad",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   title: {
//     color: "white",
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },
// });




import React, { useEffect, useRef } from "react";
import { Text, StyleSheet, Animated, Easing } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

export default function SplashScreen() {
  const navigation = useNavigation<any>();

  // Animated values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Animate text appearance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate to Login after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace("Login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [fadeAnim, slideAnim, navigation]);

  return (
    <LinearGradient
      colors={["#2E3B82", "#1E40AF", "#3730A3"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.textContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.title}>JAN SEVA CONNECT</Text>
        <Text style={styles.subtitle}>Citizen Issue Reporting</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 2,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.9)",
    letterSpacing: 1,
    textAlign: "center",
  },
});
