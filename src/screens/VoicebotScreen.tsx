import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

type Message = { id: string; text: string; sender: "user" | "bot"; imageUri?: string; audioUri?: string };

export default function VoicebotScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hello! I am your Citizen Assistant. How can I help you today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  }, [messages]);

  // --- Image Picker ---
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled) setSelectedImage(result.assets[0]);
  };

  // --- Audio Recording ---
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const audioChunks: BlobPart[] = [];
      mediaRecorder.ondataavailable = (event) => audioChunks.push(event.data);
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
        setRecordedAudio(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Mic error:", err);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  // --- Send Message ---
  const sendMessage = async () => {
    if (!input.trim() && !selectedImage && !recordedAudio) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input || "",
      sender: "user",
      imageUri: selectedImage?.uri,
      audioUri: recordedAudio ? URL.createObjectURL(recordedAudio) : undefined,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const formData = new FormData();
      if (input) formData.append("prompt", input);
      if (selectedImage) {
        const uriParts = selectedImage.uri.split(".");
        const fileType = uriParts[uriParts.length - 1];
        formData.append("image", {
          uri: selectedImage.uri,
          name: `photo.${fileType}`,
          type: `image/${fileType}`,
        } as any);
      }
      if (recordedAudio) {
        formData.append("audio", recordedAudio, "voice.webm");
      }

      const response = await fetch("http://172.29.233.48:5000/analyze", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      const botMsg: Message = { id: (Date.now() + 1).toString(), text: data.response || "Sorry, I couldn't process that.", sender: "bot" };
      setMessages((prev) => [...prev, botMsg]);
      setLoading(false);
      setSelectedImage(null);
      setRecordedAudio(null);

      if (data.response) speakResponse(data.response, "en");
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { id: (Date.now() + 2).toString(), text: "Server error. Please try again later.", sender: "bot" }]);
      setLoading(false);
    }
  };

  const speakResponse = async (text: string, language: string = "en") => {
    if (!text) return;
    try {
      const res = await fetch("http://172.29.233.48:5000/text-to-speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language }),
      });
      const blob = await res.blob();
      const audioUrl = URL.createObjectURL(blob);
      const audio = new Audio(audioUrl);
      audio.play();
    } catch (err) {
      console.error("TTS failed:", err);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <FlatList
        ref={flatListRef}
        data={[...messages].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.message, item.sender === "bot" ? styles.botMsg : styles.userMsg]}>
            {item.imageUri && <Image source={{ uri: item.imageUri }} style={styles.imagePreview} />}
            {item.audioUri && <Text style={{ fontStyle: "italic" }}>🎵 Voice message attached</Text>}
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={{ padding: 15 }}
        inverted
      />

      {loading && <ActivityIndicator size="small" color="#004aad" style={{ padding: 10 }} />}

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
          <Text style={{ color: "white" }}>📷</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.imageBtn} onPress={isRecording ? stopRecording : startRecording}>
          <Text style={{ color: "white" }}>{isRecording ? "⏹️ Stop" : "🎙️ Record"}</Text>
        </TouchableOpacity>

        <TextInput style={styles.input} placeholder="Type your message..." value={input} onChangeText={setInput} />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2" },
  message: { padding: 10, borderRadius: 10, marginBottom: 10, maxWidth: "80%" },
  botMsg: { backgroundColor: "#004aad20", alignSelf: "flex-start" },
  userMsg: { backgroundColor: "#004aad", alignSelf: "flex-end" },
  messageText: { color: "#000" },
  inputContainer: { flexDirection: "row", padding: 10, backgroundColor: "white", borderTopWidth: 1, borderColor: "#ccc" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 25, paddingHorizontal: 15, paddingVertical: 10, marginHorizontal: 5 },
  sendBtn: { backgroundColor: "#004aad", borderRadius: 25, paddingHorizontal: 20, justifyContent: "center" },
  sendText: { color: "white", fontWeight: "bold" },
  imageBtn: { backgroundColor: "#ff6600", borderRadius: 25, paddingHorizontal: 15, justifyContent: "center", alignItems: "center", marginRight: 5 },
  imagePreview: { width: 150, height: 150, borderRadius: 10, marginBottom: 5 },
});
