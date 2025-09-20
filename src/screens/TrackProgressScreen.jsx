import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import { MaterialIcons, Feather, Entypo } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';

export default function TrackProgressScreen({ navigation }) {
  const [caseDetails] = useState({
    id: '542332',
    title: 'Street light not working...',
    createdDate: '20-Jan-2022',
    eta: '24-Jan-2022',
    status: 'Submitted',
    criticalLevel: 'Severe',
    assignedTo: {
      name: 'Kumar Vasudha',
      role: 'Executive ER',
      avatar: null
    },
    location: {
      zone: '05',
      division: '51',
      address: 'Street 186 Yea Chalayaram Street, Yamalaram'
    },
    summary: 'Hey There, in my street some of the street lights are not working. The entire street looks dark, kindly consider it as priority and resolve ASAP.',
    timeline: [
      { stage: 'Submitted', completed: true, current: true },
      { stage: 'Reviewed', completed: false, current: false },
      { stage: 'InProgress', completed: false, current: false },
      { stage: 'Completed', completed: false, current: false },
    ]
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return COLORS.green;
      case 'InProgress': return COLORS.orange;
      case 'Reviewed': return COLORS.blue;
      case 'Submitted': return COLORS.purple || '#6366F1';
      default: return COLORS.gray;
    }
  };

  const getCriticalColor = (level) => {
    switch (level) {
      case 'Severe': return '#FF1744';
      case 'High': return COLORS.red;
      case 'Medium': return COLORS.orange;
      case 'Low': return COLORS.green;
      default: return COLORS.gray;
    }
  };

  const renderStatusTimeline = () => {
    return (
      <View style={styles.statusContainer}>
        <Text style={styles.sectionTitle}>STATUS</Text>
        <View style={styles.timelineContainer}>
          {caseDetails.timeline.map((stage, index) => (
            <View key={index} style={styles.timelineStep}>
              <View style={[
                styles.timelineCircle,
                {
                  backgroundColor: stage.completed 
                    ? getStatusColor(stage.stage) 
                    : stage.current 
                      ? getStatusColor(stage.stage)
                      : '#E0E0E0'
                }
              ]}>
                {stage.completed && (
                  <MaterialIcons name="check" size={12} color="white" />
                )}
              </View>
              <Text style={[
                styles.timelineLabel,
                { color: stage.completed || stage.current ? '#333' : '#999' }
              ]}>
                {stage.stage}
              </Text>
              {index < caseDetails.timeline.length - 1 && (
                <View style={[
                  styles.timelineConnector,
                  { backgroundColor: stage.completed ? getStatusColor(stage.stage) : '#E0E0E0' }
                ]} />
              )}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Custom Header with gradient background */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>View Case</Text>
          <TouchableOpacity>
            <Entypo name="dots-three-vertical" size={20} color="white" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.caseHeader}>
          <Text style={styles.caseId}>CASE ID: {caseDetails.id}</Text>
          <Text style={styles.caseTitle}>{caseDetails.title}</Text>
          
          <View style={styles.caseMetaRow}>
            <View>
              <Text style={styles.metaLabel}>Created on</Text>
              <Text style={styles.metaValue}>{caseDetails.createdDate}</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Appx. ETA</Text>
              <Text style={styles.metaValue}>{caseDetails.eta}</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Status</Text>
              <Text style={styles.metaValue}>{caseDetails.status}</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView style={styles.contentContainer}>
        {/* Status Timeline */}
        {renderStatusTimeline()}

        {/* Critical Level and Assigned To */}
        <View style={styles.detailsRow}>
          <View style={styles.criticalSection}>
            <Text style={styles.sectionTitle}>CRITICAL LEVEL</Text>
            <View style={styles.criticalBadge}>
              <Text style={[styles.criticalText, { color: getCriticalColor(caseDetails.criticalLevel) }]}>
                {caseDetails.criticalLevel}
              </Text>
              <View style={[styles.criticalIndicator, { backgroundColor: getCriticalColor(caseDetails.criticalLevel) }]}>
                <Text style={styles.criticalIcon}>!</Text>
              </View>
            </View>
          </View>

          <View style={styles.assignedSection}>
            <Text style={styles.sectionTitle}>ASSIGNED TO:</Text>
            <View style={styles.assignedUser}>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarText}>KV</Text>
              </View>
              <View>
                <Text style={styles.userName}>{caseDetails.assignedTo.name}</Text>
                <Text style={styles.userRole}>{caseDetails.assignedTo.role}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Location */}
        <View style={styles.locationContainer}>
          <Text style={styles.sectionTitle}>LOCATION</Text>
          <View style={styles.locationCard}>
            <View style={styles.locationLeft}>
              <Text style={styles.zoneText}>ZONE</Text>
              <Text style={styles.zoneNumber}>{caseDetails.location.zone}</Text>
            </View>
            <View style={styles.locationMiddle}>
              <Text style={styles.divisionText}>DIV</Text>
              <Text style={styles.divisionNumber}>{caseDetails.location.division}</Text>
            </View>
            <View style={styles.locationRight}>
              <Text style={styles.addressLabel}>ADDRESS</Text>
              <Text style={styles.addressText}>{caseDetails.location.address}</Text>
            </View>
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryContainer}>
          <Text style={styles.sectionTitle}>SUMMARY:</Text>
          <Text style={styles.summaryText}>{caseDetails.summary}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="photo-camera" size={24} color="#6366F1" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="mic" size={24} color="#6366F1" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.sendButton]}>
            <MaterialIcons name="send" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  headerContainer: {
    backgroundColor: '#6366F1',
    paddingTop: 44,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  caseHeader: {
    alignItems: 'flex-start',
  },
  caseId: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginBottom: 4,
  },
  caseTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  caseMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  metaLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginBottom: 2,
  },
  metaValue: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  statusContainer: {
    padding: 20,
    backgroundColor: 'white',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  timelineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  timelineStep: {
    alignItems: 'center',
    flex: 1,
  },
  timelineCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  timelineLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  timelineConnector: {
    position: 'absolute',
    top: 10,
    height: 2,
    left: '50%',
    right: '-50%',
    zIndex: -1,
  },
  detailsRow: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'white',
  },
  criticalSection: {
    flex: 1,
    marginRight: 20,
  },
  criticalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  criticalText: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  criticalIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  criticalIcon: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  assignedSection: {
    flex: 1,
  },
  assignedUser: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  userRole: {
    fontSize: 12,
    color: '#666',
  },
  locationContainer: {
    padding: 20,
    backgroundColor: 'white',
  },
  locationCard: {
    backgroundColor: '#6366F1',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
  },
  locationLeft: {
    marginRight: 16,
    alignItems: 'center',
  },
  zoneText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginBottom: 4,
  },
  zoneNumber: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  locationMiddle: {
    marginRight: 16,
    alignItems: 'center',
  },
  divisionText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginBottom: 4,
  },
  divisionNumber: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  locationRight: {
    flex: 1,
  },
  addressLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginBottom: 4,
  },
  addressText: {
    color: 'white',
    fontSize: 12,
    lineHeight: 16,
  },
  summaryContainer: {
    padding: 20,
    backgroundColor: 'white',
  },
  summaryText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  sendButton: {
    backgroundColor: '#6366F1',
  },
});