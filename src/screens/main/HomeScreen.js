import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const quickActions = [
    {
      id: 1,
      title: 'AI Support Agent',
      subtitle: 'Chat with AI advisor',
      icon: 'chatbubbles',
      color: COLORS.primary,
      screen: 'AgentChat'
    },
    {
      id: 2,
      title: 'Voice Journal',
      subtitle: 'Record your thoughts',
      icon: 'mic',
      color: COLORS.accent,
      screen: 'VoiceJournal'
    },
    {
      id: 3,
      title: 'Safety Check',
      subtitle: 'Check in with contacts',
      icon: 'shield-checkmark',
      color: COLORS.primary,
      screen: 'SafetyCheckin'
    },
    {
      id: 4,
      title: 'Find Support',
      subtitle: 'Locate nearby resources',
      icon: 'location',
      color: COLORS.secondary,
      screen: 'SupportMap'
    },
    {
      id: 5,
      title: 'Evidence Vault',
      subtitle: 'Secure document storage',
      icon: 'folder-open',
      color: COLORS.textSecondary,
      screen: 'EvidenceVault'
    }
  ];

  const dailyInspiration = [
    "You are braver than you believe, stronger than you seem, and more loved than you know.",
    "Healing is not linear, but every step forward counts.",
    "Your story is important. Your voice matters. You matter.",
    "Recovery is not a race. Be patient with yourself.",
    "You have survived 100% of your worst days. You're doing great."
  ];

  const supportResources = [
    {
      title: 'Crisis Helpline',
      subtitle: 'GBV Command Centre',
      phone: '0800-428-428',
      available: '24/7',
      icon: 'call',
      color: COLORS.error
    },
    {
      title: 'Legal Aid SA',
      subtitle: 'Free legal assistance',
      phone: '0800-110-110',
      available: '24/7',
      icon: 'library',
      color: COLORS.primary
    },
    {
      title: 'LifeLine',
      subtitle: 'Crisis counseling',
      phone: '0861-322-322',
      available: '24/7',
      icon: 'heart',
      color: COLORS.accent
    }
  ];

  const todayInspiration = dailyInspiration[Math.floor(Math.random() * dailyInspiration.length)];

  const handleEmergencySOS = () => {
    Alert.alert(
      'Emergency SOS',
      'This will start the emergency protocol. Are you sure you want to continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => navigation.navigate('EmergencySOS') },
      ]
    );
  };

  const handleQuickAction = (screen) => {
    navigation.navigate(screen);
  };

  const handleSupportCall = (phone, title) => {
    Alert.alert(
      'Call Support',
      `Do you want to call ${title} at ${phone}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log(`Calling ${phone}`) },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.greetingContainer}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.userName}>
              {user?.email ? user.email.split('@')[0] : 'Warrior'}
            </Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {/* Status Card */}
        <View style={styles.statusSection}>
          <LinearGradient
            colors={[COLORS.primaryLight, COLORS.primary]}
            style={styles.statusCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.statusContent}>
              <Ionicons name="shield-checkmark" size={32} color={COLORS.surface} />
              <View style={styles.statusText}>
                <Text style={styles.statusTitle}>You're Safe Today</Text>
                <Text style={styles.statusSubtitle}>
                  {currentTime.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Emergency SOS */}
        <View style={styles.emergencySection}>
          <TouchableOpacity 
            style={styles.emergencyButton}
            onPress={handleEmergencySOS}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[COLORS.error, '#ff6b6b']}
              style={styles.emergencyGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.emergencyContent}>
                <View style={styles.emergencyIcon}>
                  <Ionicons name="warning" size={32} color={COLORS.surface} />
                </View>
                <View style={styles.emergencyText}>
                  <Text style={styles.emergencyTitle}>EMERGENCY SOS</Text>
                  <Text style={styles.emergencySubtitle}>Tap for immediate help</Text>
                </View>
                <View style={styles.emergencyIndicator}>
                  <Ionicons name="chevron-forward" size={24} color={COLORS.surface} />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickActionCard}
                onPress={() => handleQuickAction(action.screen)}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}15` }]}>
                  <Ionicons name={action.icon} size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionTitle}>{action.title}</Text>
                <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Daily Inspiration */}
        <View style={styles.inspirationSection}>
          <Text style={styles.sectionTitle}>Daily Inspiration</Text>
          <View style={styles.inspirationCard}>
            <View style={styles.inspirationIcon}>
              <Ionicons name="heart" size={24} color={COLORS.accent} />
            </View>
            <Text style={styles.inspirationText}>{todayInspiration}</Text>
          </View>
        </View>

        {/* Support Resources */}
        <View style={styles.supportSection}>
          <Text style={styles.sectionTitle}>Support Resources</Text>
          <View style={styles.supportList}>
            {supportResources.map((resource, index) => (
              <TouchableOpacity
                key={index}
                style={styles.supportCard}
                onPress={() => handleSupportCall(resource.phone, resource.title)}
              >
                <View style={[styles.supportIcon, { backgroundColor: `${resource.color}15` }]}>
                  <Ionicons name={resource.icon} size={20} color={resource.color} />
                </View>
                <View style={styles.supportInfo}>
                  <Text style={styles.supportTitle}>{resource.title}</Text>
                  <Text style={styles.supportSubtitle}>{resource.subtitle}</Text>
                  <Text style={styles.supportAvailable}>Available {resource.available}</Text>
                </View>
                <View style={styles.supportAction}>
                  <Ionicons name="call" size={16} color={resource.color} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.activitySection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityCard}>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              </View>
              <View style={styles.activityText}>
                <Text style={styles.activityTitle}>Safety check completed</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Ionicons name="mic" size={20} color={COLORS.accent} />
              </View>
              <View style={styles.activityText}>
                <Text style={styles.activityTitle}>Voice journal entry recorded</Text>
                <Text style={styles.activityTime}>Yesterday</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  userName: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 4,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  statusSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  statusCard: {
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    ...SHADOWS.base,
  },
  statusContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    marginLeft: SPACING.base,
    flex: 1,
  },
  statusTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  statusSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  emergencySection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  emergencyButton: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  emergencyGradient: {
    padding: SPACING.lg,
  },
  emergencyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emergencyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: `${COLORS.surface}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyText: {
    flex: 1,
    marginLeft: SPACING.base,
  },
  emergencyTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  emergencySubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  emergencyIndicator: {
    marginLeft: SPACING.sm,
  },
  quickActionsSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    alignItems: 'center',
    marginBottom: SPACING.base,
    ...SHADOWS.sm,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  quickActionTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  quickActionSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  inspirationSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  inspirationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    ...SHADOWS.sm,
  },
  inspirationIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${COLORS.accent}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
    marginTop: 2,
  },
  inspirationText: {
    flex: 1,
    fontSize: FONTS.base,
    color: COLORS.text,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  supportSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  supportList: {
    gap: SPACING.sm,
  },
  supportCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  supportIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
  },
  supportInfo: {
    flex: 1,
  },
  supportTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  supportSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  supportAvailable: {
    fontSize: FONTS.xs,
    color: COLORS.success,
    marginTop: 2,
    fontWeight: '500',
  },
  supportAction: {
    marginLeft: SPACING.sm,
  },
  activitySection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  activityCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    ...SHADOWS.sm,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceLight,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${COLORS.success}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
  },
  activityText: {
    flex: 1,
  },
  activityTitle: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  activityTime: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});

export default HomeScreen;
