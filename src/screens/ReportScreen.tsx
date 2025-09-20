// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   TextInput,
//   Alert,
//   ScrollView,
//   Image,
// } from "react-native";
// import * as Location from "expo-location";
// import * as ImagePicker from "expo-image-picker";
// import { Ionicons } from "@expo/vector-icons";

// export default function ReportScreen() {
//   const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
//   const [description, setDescription] = useState("");
//   const [location, setLocation] = useState("Enter location or tap to detect");
//   const [images, setImages] = useState<string[]>([]);

//   // Request location permission & get current location
//   const getLocation = async () => {
//     const { status } = await Location.requestForegroundPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert("Permission Denied", "Location permission is required.");
//       return;
//     }
//     const loc = await Location.getCurrentPositionAsync({});
//     setLocation(`${loc.coords.latitude.toFixed(5)}, ${loc.coords.longitude.toFixed(5)}`);
//   };

//   useEffect(() => {
//     getLocation();
//   }, []);

//   const issueTypes = [
//     { label: "Road Issues", icon: "car" },
//     { label: "Water Supply", icon: "water" },
//     { label: "Electricity", icon: "flash" },
//     { label: "Garbage", icon: "trash" },
//     { label: "Drainage", icon: "cloudy" },
//     { label: "Other", icon: "document-text" },
//   ];

//   // Pick image from camera or gallery
//   const pickImage = async (fromCamera: boolean) => {
//     let result;
//     if (fromCamera) {
//       result = await ImagePicker.launchCameraAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         quality: 0.7,
//       });
//     } else {
//       result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         quality: 0.7,
//       });
//     }

//     if (!result.canceled) {
//       setImages((prev) => [...prev, result.assets[0].uri]);
//     }
//   };

//   const handleSubmit = () => {
//     if (!selectedIssue) {
//       Alert.alert("Error", "Please select an issue type.");
//       return;
//     }
//     if (!description) {
//       Alert.alert("Error", "Please add a description of the issue.");
//       return;
//     }

//     const reportData = {
//       issueType: selectedIssue,
//       location,
//       description,
//       images,
//       timestamp: new Date(),
//     };

//     console.log("Report Submitted:", reportData);
//     Alert.alert("Success", "Civic Issue Reported Successfully!");
//     // Clear form
//     setSelectedIssue(null);
//     setDescription("");
//     setImages([]);
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* Header */}
//       <Text style={styles.title}>Report Civic Issue</Text>
//       <Text style={styles.subtitle}>Help make your city better</Text>

//       {/* Issue Section */}
//       <Text style={styles.sectionTitle}>What’s the issue?</Text>
//       <View style={styles.issueGrid}>
//         {issueTypes.map((item, index) => (
//           <TouchableOpacity
//             key={index}
//             style={[
//               styles.issueButton,
//               selectedIssue === item.label && styles.selectedIssue,
//             ]}
//             onPress={() => setSelectedIssue(item.label)}
//           >
//             <Ionicons
//               name={item.icon as any}
//               size={26}
//               color={selectedIssue === item.label ? "white" : "#004aad"}
//             />
//             <Text
//               style={[
//                 styles.issueText,
//                 selectedIssue === item.label && { color: "white" },
//               ]}
//             >
//               {item.label}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Location */}
//       <Text style={styles.sectionTitle}>Location</Text>
//       <TouchableOpacity style={styles.locationBox} onPress={getLocation}>
//         <Text style={{ color: "#555" }}>{location}</Text>
//         <Ionicons name="location-outline" size={20} color="#004aad" />
//       </TouchableOpacity>

//       {/* Add Evidence */}
//       <Text style={styles.sectionTitle}>Add Evidence</Text>
//       <View style={styles.row}>
//         <TouchableOpacity style={styles.cameraBtn} onPress={() => pickImage(true)}>
//           <Ionicons name="camera" size={22} color="white" />
//           <Text style={styles.btnText}>Camera</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.galleryBtn} onPress={() => pickImage(false)}>
//           <Ionicons name="images" size={22} color="white" />
//           <Text style={styles.btnText}>Gallery</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Show selected images */}
//       <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//         {images.map((img, i) => (
//           <Image
//             key={i}
//             source={{ uri: img }}
//             style={{ width: 80, height: 80, borderRadius: 10, marginRight: 10 }}
//           />
//         ))}
//       </ScrollView>

//       {/* Description */}
//       <Text style={styles.sectionTitle}>Description</Text>
//       <View style={styles.descriptionBox}>
//         <TextInput
//           style={{ flex: 1 }}
//           placeholder="Describe the issue in detail..."
//           value={description}
//           onChangeText={setDescription}
//           multiline
//         />
//         <Ionicons name="mic-outline" size={22} color="#004aad" />
//       </View>

//       {/* Submit */}
//       <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//         <Text style={styles.submitText}>Submit Report</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     backgroundColor: "white",
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     color: "#004aad",
//   },
//   subtitle: {
//     fontSize: 14,
//     color: "#777",
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginTop: 15,
//     marginBottom: 10,
//   },
//   issueGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   issueButton: {
//     width: "30%",
//     padding: 15,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: "#ccc",
//     alignItems: "center",
//     marginBottom: 15,
//     backgroundColor: "#f8f9ff",
//   },
//   selectedIssue: {
//     backgroundColor: "#004aad",
//     borderColor: "#004aad",
//   },
//   issueText: {
//     marginTop: 8,
//     fontSize: 12,
//     textAlign: "center",
//     color: "#004aad",
//   },
//   locationBox: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 10,
//     padding: 12,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginVertical: 10,
//   },
//   cameraBtn: {
//     flex: 1,
//     backgroundColor: "#004aad",
//     padding: 15,
//     borderRadius: 10,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     marginRight: 8,
//   },
//   galleryBtn: {
//     flex: 1,
//     backgroundColor: "green",
//     padding: 15,
//     borderRadius: 10,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     marginLeft: 8,
//   },
//   btnText: { color: "white", fontWeight: "bold", marginLeft: 6 },
//   descriptionBox: {
//     flexDirection: "row",
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 10,
//     padding: 10,
//     alignItems: "flex-start",
//   },
//   submitButton: {
//     backgroundColor: "#004aad",
//     padding: 15,
//     borderRadius: 10,
//     marginTop: 20,
//   },
//   submitText: {
//     color: "white",
//     textAlign: "center",
//     fontWeight: "bold",
//     fontSize: 16,
//   },
// });

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, StyleSheet, Modal } from 'react-native';
import { MaterialIcons, FontAwesome5, Entypo } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Audio } from 'expo-av';
import { COLORS } from '../utils/theme';

export default function ReportScreen({ navigation }: any) {
  const [photo, setPhoto] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Detecting location...');
  const [category, setCategory] = useState('');
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const categories = [
    "Road & Transportation",
    "Water Supply", 
    "Electricity",
    "Waste Management",
    "Street Lighting",
    "Public Safety",
    "Other"
  ];

  const requestAudioPermission = async () => {
    const { status } = await Audio.requestPermissionsAsync();
    if (status !== 'granted') return false;
    return true;
  };

  const startRecording = async () => {
    const hasPermission = await requestAudioPermission();
    if (!hasPermission) return;
    await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
    const { recording } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
    setRecording(recording);
    setIsRecording(true);
    setRecordingDuration(0);
    // @ts-ignore
    recording._interval = setInterval(() => setRecordingDuration(prev => prev + 1), 1000);
  };

  const stopRecording = async () => {
    if (!recording) return;
    setIsRecording(false);
    // @ts-ignore
    clearInterval(recording._interval);
    await recording.stopAndUnloadAsync();
    setAudioUri(recording.getURI());
    setRecording(null);
  };

  const playRecording = async () => {
    if (!audioUri) return;
    const { sound } = await Audio.Sound.createAsync({ uri: audioUri });
    await sound.playAsync();
  };

  const deleteRecording = () => {
    setAudioUri(null);
    setRecordingDuration(0);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2,'0')}`;
  };

  const handlePhotoUpload = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
      setCategory("Road & Transportation");
      setLocation("Anna Salai, Chennai, Tamil Nadu");
      setDescription("Pothole detected on the road.");
    }
  };

  const handleSubmit = () => {
    if (!category || (!description.trim() && !audioUri)) return;
    setModalVisible(true);
  };

  return (
    <View style={{ flex:1, backgroundColor: COLORS.blueLight }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
          <Text style={{ color: COLORS.blueDark, fontWeight:'600' }}>← Back</Text>
        </TouchableOpacity>

        <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: 'white' }}>
          Report an Issue
        </Text>

        {/* Photo Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Photo</Text>
          <TouchableOpacity style={styles.photoPlaceholder} onPress={handlePhotoUpload}>
            {photo ? <Image source={{ uri: photo }} style={styles.photo} /> :
              <>
                <FontAwesome5 name="camera" size={36} color={COLORS.blueDark} />
                <Text style={{ color: COLORS.blueDark, marginTop: 8 }}>Tap to upload photo</Text>
              </>
            }
          </TouchableOpacity>
        </View>

        {/* Location */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Location</Text>
          <View style={{ flexDirection:'row', alignItems:'center' }}>
            <Entypo name="location-pin" size={20} color={COLORS.blueDark} />
            <Text style={{ marginLeft:6 }}>{location}</Text>
          </View>
        </View>

        {/* Category */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Category</Text>
          <View style={{ flexDirection:'row', flexWrap:'wrap' }}>
            {categories.map(cat => (
              <TouchableOpacity key={cat} style={[styles.categoryBtn, category === cat && { backgroundColor: COLORS.blueDark }]} onPress={() => setCategory(cat)}>
                <Text style={{ color: category === cat ? 'white' : '#000' }}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Description</Text>
          <TextInput style={styles.textarea} multiline placeholder="Describe the issue..." value={description} onChangeText={setDescription}/>
        </View>

        {/* Voice Recording */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Voice Recording</Text>
          {!audioUri ? (
            !isRecording ? (
              <View style={styles.voiceRow}>
                <TouchableOpacity style={styles.recordButton} onPress={startRecording}>
                  <MaterialIcons name="mic" size={32} color="white" />
                </TouchableOpacity>
                <Text style={styles.recordText}>Hold to start recording and describe your issue</Text>
              </View>
            ) : (
              <View style={styles.voiceRow}>
                <TouchableOpacity style={styles.stopButton} onPress={stopRecording}>
                  <MaterialIcons name="stop" size={32} color="white" />
                </TouchableOpacity>
                <Text style={styles.recordText}>Recording... {formatDuration(recordingDuration)}</Text>
              </View>
            )
          ) : (
            <View style={styles.audioPlayer}>
              <TouchableOpacity style={styles.playButton} onPress={playRecording}>
                <MaterialIcons name="play-arrow" size={24} color={COLORS.blueDark} />
              </TouchableOpacity>
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={{ fontWeight: '600' }}>Voice Recording</Text>
                <Text>{formatDuration(recordingDuration)}</Text>
              </View>
              <TouchableOpacity onPress={deleteRecording}>
                <MaterialIcons name="delete" size={20} color="#dc2626" />
              </TouchableOpacity>
            </View>
          )}
        </View>

      </ScrollView>

      {/* Submit Button */}
      <TouchableOpacity style={[styles.submitBtn, { backgroundColor: '#1e3a8a' }]} onPress={handleSubmit}>
        <MaterialIcons name="send" size={22} color="white"/>
        <Text style={{ color:'white', marginLeft:8, fontWeight:'600'}}>Submit Report</Text>
      </TouchableOpacity>

      {/* Modal for Submission */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0,0,0,0.4)' }}>
          <View style={{ width:'85%', backgroundColor:'#fff', padding:20, borderRadius:12 }}>
            <Text style={{ fontSize:18, fontWeight:'bold', marginBottom:12 }}>Report Submitted ✅</Text>
            <Text style={{ marginBottom:8 }}><Text style={{ fontWeight:'600' }}>Category:</Text> {category}</Text>
            <Text style={{ marginBottom:8 }}><Text style={{ fontWeight:'600' }}>Location:</Text> {location}</Text>
            <Text style={{ marginBottom:8 }}><Text style={{ fontWeight:'600' }}>Description:</Text> {description}</Text>
            {photo && <Image source={{ uri: photo }} style={{ width:'100%', height:150, borderRadius:8, marginTop:8 }} />}
            <TouchableOpacity onPress={() => setModalVisible(false)} style={{ marginTop:16, backgroundColor:'#1e3a8a', padding:12, borderRadius:8, alignItems:'center' }}>
              <Text style={{ color:'white', fontWeight:'600' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor:'#fff', borderRadius:12, padding:16, marginBottom:16, shadowColor:'#000', shadowOpacity:0.1, shadowRadius:6, elevation:4 },
  cardTitle: { fontSize:16, fontWeight:'600', marginBottom:10, color: COLORS.blueDark },
  photoPlaceholder: { height:200, borderWidth:2, borderStyle:'dashed', borderColor: COLORS.blueDark, borderRadius:12, justifyContent:'center', alignItems:'center' },
  photo: { width:'100%', height:200, borderRadius:12 },
  categoryBtn: { padding:10, borderWidth:1, borderColor: COLORS.blueDark, borderRadius:8, marginRight:8, marginBottom:8 },
  textarea: { borderWidth:1, borderColor: COLORS.blueDark, borderRadius:8, minHeight:80, padding:10, textAlignVertical:'top' },

  voiceRow: { flexDirection:'row', alignItems:'center', paddingVertical:12 },
  recordButton: { backgroundColor:'#dc2626', borderRadius:35, width:70, height:70, justifyContent:'center', alignItems:'center' },
  stopButton: { backgroundColor:'#dc2626', borderRadius:35, width:70, height:70, justifyContent:'center', alignItems:'center' },
  recordText: { fontSize:14, fontWeight:'500', color: COLORS.blueDark, marginLeft:12, flexShrink:1 },
  recordingActive: { flexDirection:'row', alignItems:'center', padding:16, backgroundColor:'#fee2e2', borderRadius:12, width:'100%' },
  audioPlayer: { flexDirection:'row', alignItems:'center', padding:12, backgroundColor:'#f3f4f6', borderRadius:12, flex:1 },
  playButton: { width:40, height:40, borderRadius:20, backgroundColor:'#e0f2fe', justifyContent:'center', alignItems:'center' },

  submitBtn: { flexDirection:'row', justifyContent:'center', alignItems:'center', padding:16, borderRadius:12, margin:16 }
});
