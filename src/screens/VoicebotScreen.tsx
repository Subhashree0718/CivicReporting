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
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
  imageUri?: string;
  audioUri?: string;
};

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

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled) setSelectedImage(result.assets[0]);
  };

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

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response || "Sorry, I couldn't process that.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMsg]);
      setLoading(false);
      setSelectedImage(null);
      setRecordedAudio(null);

      if (data.response) speakResponse(data.response, "en");
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 2).toString(), text: "Server error. Please try again later.", sender: "bot" },
      ]);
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

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.sender === "user";
    return (
      <View
        style={[
          styles.message,
          isUser ? styles.userMsg : styles.botMsg,
        ]}
      >
        {item.imageUri && (
          <Image source={{ uri: item.imageUri }} style={styles.imagePreview} />
        )}
        {item.audioUri && (
          <TouchableOpacity style={styles.audioBubble}>
            <Ionicons name="play-circle-outline" size={24} color={isUser ? "#fff" : "#004aad"} />
            <Text style={[styles.audioText, { color: isUser ? "#fff" : "#004aad" }]}>
              Play Audio
            </Text>
          </TouchableOpacity>
        )}
        {item.text.length > 0 && (
          <Text style={[styles.messageText, { color: isUser ? "#fff" : "#222" }]}>
            {item.text}
          </Text>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        ref={flatListRef}
        data={[...messages].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 15 }}
        inverted
      />

      {loading && <ActivityIndicator size="small" color="#004aad" style={{ padding: 10 }} />}

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.actionBtn} onPress={pickImage}>
          <MaterialIcons name="photo-camera" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={isRecording ? stopRecording : startRecording}>
          <Ionicons name={isRecording ? "stop-circle" : "mic"} size={24} color="#fff" />
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          value={input}
          onChangeText={setInput}
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Ionicons name="send" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eef2f5" },
  message: {
    padding: 12,
    borderRadius: 15,
    marginBottom: 10,
    maxWidth: "75%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    alignSelf: "flex-start",
  },
  botMsg: { backgroundColor: "#fff" },
  userMsg: { backgroundColor: "#004aad", alignSelf: "flex-end" },
  messageText: { fontSize: 15, marginTop: 5 },
  audioBubble: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 12,
    marginVertical: 5,
    backgroundColor: "#d0e1ff20",
  },
  audioText: { marginLeft: 5, fontSize: 14 },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === "ios" ? 10 : 5,
    marginHorizontal: 5,
    fontSize: 15,
    color: "#222",
    backgroundColor: "#f9f9f9",
  },
  sendBtn: {
    backgroundColor: "#004aad",
    borderRadius: 25,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  actionBtn: {
    backgroundColor: "#ff6600",
    borderRadius: 25,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 5,
  },
  imagePreview: { width: 150, height: 150, borderRadius: 12, marginBottom: 5 },
});
