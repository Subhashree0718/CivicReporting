import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';

// Type definitions
type NotificationType =
  | 'status_update'
  | 'resolved'
  | 'acknowledgment'
  | 'system'
  | 'reminder'
  | 'community';

type PriorityType = 'low' | 'medium' | 'high';

type Notification = {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  reportId?: string;
  priority: PriorityType;
};

type Props = {
  navigation: any;
};

// Icon names allowed for Ionicons
type IonIconName =
  | 'refresh-circle'
  | 'checkmark-circle'
  | 'eye'
  | 'settings'
  | 'time'
  | 'people';

export default function NotificationsScreen({ navigation }: Props) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'status_update',
      title: 'Report Status Updated',
      message: 'Your pothole report on MG Road has been assigned to Kumar Vasudha',
      timestamp: '2025-09-20T10:30:00Z',
      isRead: false,
      reportId: '542332',
      priority: 'medium',
    },
    {
      id: 2,
      type: 'resolved',
      title: 'Issue Resolved',
      message: 'Street lighting issue on Park Street has been marked as resolved',
      timestamp: '2025-09-19T15:45:00Z',
      isRead: false,
      reportId: '542331',
      priority: 'high',
    },
    {
      id: 3,
      type: 'acknowledgment',
      title: 'Report Acknowledged',
      message: 'Your water leakage report has been received and is under review',
      timestamp: '2025-09-19T09:20:00Z',
      isRead: true,
      reportId: '542330',
      priority: 'high',
    },
    {
      id: 4,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur tonight from 11 PM to 2 AM',
      timestamp: '2025-09-18T16:00:00Z',
      isRead: true,
      priority: 'low',
    },
    {
      id: 5,
      type: 'reminder',
      title: 'Pending Report',
      message: 'You have 1 draft report saved offline. Submit when connected.',
      timestamp: '2025-09-18T08:15:00Z',
      isRead: true,
      priority: 'medium',
    },
    {
      id: 6,
      type: 'community',
      title: 'Community Update',
      message: '15 issues resolved in your area this week. Thank you for your participation!',
      timestamp: '2025-09-17T12:00:00Z',
      isRead: true,
      priority: 'low',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'reports' | 'system'>('all');

  // Get Ionicons name
  const getNotificationIcon = (type: NotificationType): IonIconName => {
    const iconMap: Record<NotificationType, IonIconName> = {
      status_update: 'refresh-circle',
      resolved: 'checkmark-circle',
      acknowledgment: 'eye',
      system: 'settings',
      reminder: 'time',
      community: 'people',
    };
    return iconMap[type];
  };

  const getNotificationColor = (type: NotificationType, priority: PriorityType): string => {
    const notif = notifications.find((n) => n.type === type);
    if (notif && !notif.isRead) {
      switch (type) {
        case 'resolved':
          return '#10B981';
        case 'status_update':
          return '#3B82F6';
        case 'acknowledgment':
          return '#8B5CF6';
        case 'system':
          return '#6B7280';
        case 'reminder':
          return '#F59E0B';
        case 'community':
          return '#EC4899';
        default:
          return '#6B7280';
      }
    }
    return '#9CA3AF';
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) return `${diffMins}m ago`;
    else if (diffHours < 24) return `${diffHours}h ago`;
    else return `${diffDays}d ago`;
  };

  const markAsRead = (notificationId: number) => {
    setNotifications(
      notifications.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const deleteNotification = (notificationId: number) => {
    setNotifications(notifications.filter((n) => n.id !== notificationId));
  };

  const getFilteredNotifications = () => {
    switch (filter) {
      case 'unread':
        return notifications.filter((n) => !n.isRead);
      case 'reports':
        return notifications.filter((n) =>
          ['status_update', 'resolved', 'acknowledgment'].includes(n.type)
        );
      case 'system':
        return notifications.filter((n) =>
          ['system', 'reminder', 'community'].includes(n.type)
        );
      default:
        return notifications;
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[styles.notificationCard, !item.isRead && styles.unreadCard]}
      onPress={() => {
        markAsRead(item.id);
        if (item.reportId) {
          navigation.navigate('TrackProgress', { reportId: item.reportId });
        }
      }}
    >
      <View style={styles.notificationContent}>
        <View style={styles.iconContainer}>
          <View
            style={[styles.iconWrapper, { backgroundColor: getNotificationColor(item.type, item.priority) + '20' }]}
          >
            <Ionicons
              name={getNotificationIcon(item.type)}
              size={20}
              color={getNotificationColor(item.type, item.priority)}
            />
          </View>
          {!item.isRead && <View style={styles.unreadDot} />}
        </View>

        <View style={styles.textContainer}>
          <View style={styles.headerRow}>
            <Text style={[styles.title, !item.isRead && styles.unreadTitle]}>{item.title}</Text>
            <Text style={styles.timestamp}>{formatTimestamp(item.timestamp)}</Text>
          </View>

          <Text style={styles.message} numberOfLines={2}>
            {item.message}
          </Text>

          {item.reportId && (
            <View style={styles.reportBadge}>
              <Text style={styles.reportBadgeText}>Report #{item.reportId}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.deleteButton} onPress={() => deleteNotification(item.id)}>
          <MaterialIcons name="close" size={18} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Ionicons name="notifications-off-outline" size={48} color="#9CA3AF" />
      </View>
      <Text style={styles.emptyTitle}>No Notifications</Text>
      <Text style={styles.emptySubtitle}>You're all caught up! New notifications will appear here.</Text>
    </View>
  );

  const filterButtons = [
    { key: 'all', label: 'All', count: notifications.length },
    { key: 'unread', label: 'Unread', count: unreadCount },
    {
      key: 'reports',
      label: 'Reports',
      count: notifications.filter((n) =>
        ['status_update', 'resolved', 'acknowledgment'].includes(n.type)
      ).length,
    },
    {
      key: 'system',
      label: 'System',
      count: notifications.filter((n) =>
        ['system', 'reminder', 'community'].includes(n.type)
      ).length,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Notifications</Text>
          <Text style={styles.headerSubtitle}>{unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}</Text>
        </View>
        <TouchableOpacity style={styles.headerAction} onPress={markAllAsRead} disabled={unreadCount === 0}>
          <Text style={[styles.markAllText, unreadCount === 0 && styles.disabledText]}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {filterButtons.map((filterItem) => (
          <TouchableOpacity
            key={filterItem.key}
            style={[styles.filterButton, filter === filterItem.key && styles.activeFilterButton]}
            onPress={() => setFilter(filterItem.key as any)}
          >
            <Text style={[styles.filterText, filter === filterItem.key && styles.activeFilterText]}>
              {filterItem.label}
            </Text>
            {filterItem.count > 0 && (
              <View style={[styles.countBadge, filter === filterItem.key && styles.activeCountBadge]}>
                <Text style={[styles.countText, filter === filterItem.key && styles.activeCountText]}>
                  {filterItem.count}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Notification List */}
      {getFilteredNotifications().length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={getFilteredNotifications()}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  backButton: { padding: 8, marginRight: 12 },
  headerContent: { flex: 1 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1F2937' },
  headerSubtitle: { fontSize: 14, color: '#6B7280', marginTop: 2 },
  headerAction: { padding: 8 },
  markAllText: { fontSize: 14, color: '#6366F1', fontWeight: '500' },
  disabledText: { color: '#9CA3AF' },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#F3F4F6',
  },
  activeFilterButton: { backgroundColor: '#6366F1' },
  filterText: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  activeFilterText: { color: 'white' },
  countBadge: { backgroundColor: '#E5E7EB', borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2, marginLeft: 6 },
  activeCountBadge: { backgroundColor: 'rgba(255,255,255,0.2)' },
  countText: { fontSize: 10, color: '#374151', fontWeight: '600' },
  activeCountText: { color: 'white' },
  listContainer: { padding: 20 },
  notificationCard: { backgroundColor: '#FFFFFF', borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  unreadCard: { borderLeftWidth: 4, borderLeftColor: '#6366F1', shadowOpacity: 0.1 },
  notificationContent: { flexDirection: 'row', padding: 16 },
  iconContainer: { position: 'relative', marginRight: 12 },
  iconWrapper: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  unreadDot: { position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444' },
  textContainer: { flex: 1 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  title: { fontSize: 14, fontWeight: '600', color: '#374151', flex: 1, marginRight: 8 },
  unreadTitle: { color: '#1F2937' },
  timestamp: { fontSize: 12, color: '#9CA3AF' },
  message: { fontSize: 13, color: '#6B7280', lineHeight: 18, marginBottom: 8 },
  reportBadge: { alignSelf: 'flex-start', backgroundColor: '#EFF6FF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  reportBadgeText: { fontSize: 11, color: '#3B82F6', fontWeight: '500' },
  deleteButton: { padding: 4, alignSelf: 'flex-start' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyIconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: '#1F2937', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center', lineHeight: 20 },
});
