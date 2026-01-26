import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type Props = {
  text: string;
  onPress: () => void;
};

export default function GradientButton({ text, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <LinearGradient
        colors={["#004aad", "#00aaff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.text}>{text}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%" },
  gradient: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  text: { color: "white", fontWeight: "bold", fontSize: 16 },
});
