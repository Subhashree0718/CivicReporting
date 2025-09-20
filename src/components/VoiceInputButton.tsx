import React, { useState } from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  onResult: (text: string) => void;
};

export default function VoiceInputButton({ onResult }: Props) {
  const [loading, setLoading] = useState(false);

  const handleVoiceInput = async () => {
    setLoading(true);
    // Mock voice recognition
    setTimeout(() => {
      const result = "Sample transcribed text from voice";
      onResult(result);
      setLoading(false);
    }, 1500);
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handleVoiceInput} disabled={loading}>
      {loading ? <ActivityIndicator color="white" /> : <Ionicons name="mic" size={24} color="white" />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#004aad",
    padding: 15,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
});
