import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import MonetizationService from '../../services/MonetizationService';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const { width } = Dimensions.get('window');

const AnalyticsDashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [hasAccess, setHasAccess] = useState(false);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [timeframe, setTimeframe] = useState('week'); // week, month, year
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAccess();
    loadAnalytics();
  }, [timeframe]);

  const checkAccess = async () => {
    const access = await MonetizationService.hasFeatureAccess(user?.uid, 'analytics_dashboard');
    setHasAccess(access);
  };

  const loadAnalytics = async () => {
    setLoading(true);
    // In production, this would fetch real analytics data
    setTimeout(() => {
      setAnalyticsData({
        safetyChecks: {
          total: 45,
          trend: 12,
          average: 6.4,
        },
        moodTracking: {
          average: 6.2,
          trend: -0.3,
          entries: 38,
          distribution: {
            excellent: 15,
            good: 45,
            okay: 25,
            difficult: 12,
            crisis: 3,
          }
        },
        emergencyContacts: {
          used: 3,
          lastUsed: new Date(2024, 2, 10),
          mostUsed: 'Crisis Hotline',
        },
        appUsage: {
          totalMinutes: 420,
          sessionsCount: 67,
          averageSession: 6.3,
          mostUsedFeature: 'Safety Planning',
        },
        resources: {
          accessed: 23,
          favorites: 8,
          shared: 5,
          categories: {
            'Mental Health': 12,
            'Legal Support': 6,
            'Housing': 3,
            'Financial': 2,
          }
        },
        progress: {
          goalsCompleted: 4,
          goalsActive: 2,
          streakDays: 12,
          achievements: ['7-Day Check-in', 'First Safety Plan', 'Resource Explorer'],
        }
      });
      setLoading(false);
    }, 1000);
  };

  const StatCard = ({ 
    title, 
    value, 
    change, 
    changeType, 
    icon, 
    color, 
    subtitle,
    gradient 
  }) => (
    <View style={styles.statCard}>
      <LinearGradient
        colors={gradient || [color, `${color}99`]}
        style={styles.statCardGradient}
      >
        <View style={styles.statCardContent}>
          <View style={styles.statCardHeader}>
            <Ionicons name={icon} size={24} color={COLORS.textOnPrimary} />
            <Text style={styles.statCardTitle}>{title}</Text>
          </View>
          
          <Text style={styles.statCardValue}>{value}</Text>
          
          {subtitle && (
            <Text style={styles.statCardSubtitle}>{subtitle}</Text>
          )}
          
          {change !== undefined && (
            <View style={styles.statCardChange}>
              <Ionicons 
                name={changeType === 'increase' ? 'trending-up' : 'trending-down'} 
                size={14} 
                color={COLORS.textOnPrimary} 
              />
              <Text style={styles.statCardChangeText}>
                {Math.abs(change)}{typeof change === 'number' ? (change % 1 === 0 ? '' : '') : ''} this {timeframe}
              </Text>
            </View>
          )}
        </View>
      </LinearGradient>
    </View>
  );

  const MoodChart = ({ data }) => {
    const moods = [
      { label: 'Excellent', value: data.excellent, color: '#4CAF50' },
      { label: 'Good', value: data.good, color: '#8BC34A' },
      { label: 'Okay', value: data.okay, color: '#FFC107' },
      { label: 'Difficult', value: data.difficult, color: '#FF9800' },
      { label: 'Crisis', value: data.crisis, color: '#F44336' },
    ];

    return (
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Mood Distribution</Text>
        <View style={styles.moodChart}>
          {moods.map((mood, index) => (
            <View key={index} style={styles.moodItem}>
              <View style={[styles.moodBar, { 
                backgroundColor: mood.color, 
                width: `${(mood.value / 100) * 100}%` 
              }]} />
              <View style={styles.moodLabel}>
                <Text style={styles.moodLabelText}>{mood.label}</Text>
                <Text style={styles.moodValue}>{mood.value}%</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const AchievementBadge = ({ achievement }) => (
    <View style={styles.achievementBadge}>
      <Ionicons name="trophy" size={20} color="#FFD700" />
      <Text style={styles.achievementText}>{achievement}</Text>
    </View>
  );

  const TimeframeSelector = () => (
    <View style={styles.timeframeSelector}>
      {['week', 'month', 'year'].map((period) => (
        <TouchableOpacity
          key={period}
          style={[
            styles.timeframeButton,
            timeframe === period && styles.timeframeButtonActive
          ]}
          onPress={() => setTimeframe(period)}
        >
          <Text style={[
            styles.timeframeButtonText,
            timeframe === period && styles.timeframeButtonTextActive
          ]}>
            {period.charAt(0).toUpperCase() + period.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (!hasAccess) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Analytics Dashboard</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.noAccessContainer}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.noAccessCard}
          >
            <Ionicons name="analytics" size={48} color={COLORS.textOnPrimary} />
            <Text style={styles.noAccessTitle}>Personal Analytics</Text>
            <Text style={styles.noAccessDescription}>
              Track your progress, mood patterns, and app usage with detailed insights
            </Text>
            
            <View style={styles.featureList}>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.featureText}>Mood tracking & patterns</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.featureText}>Safety check analytics</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.featureText}>Progress achievements</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.featureText}>Resource usage insights</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.upgradeButton}
              onPress={() => navigation.navigate('Subscription')}
            >
              <Text style={styles.upgradeButtonText}>Upgrade to Access</Text>
              <Ionicons name="arrow-forward" size={16} color={COLORS.accent} />
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </SafeAreaView>
    );
  }

  if (loading || !analyticsData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Analytics Dashboard</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading your analytics...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics Dashboard</Text>
        <TouchableOpacity onPress={() => Alert.alert('Export', 'Analytics export feature coming soon!')}>
          <Ionicons name="download-outline" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Timeframe Selector */}
        <TimeframeSelector />

        {/* Key Metrics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Metrics</Text>
          
          <View style={styles.statsGrid}>
            <StatCard
              title="Safety Checks"
              value={analyticsData.safetyChecks.total}
              change={analyticsData.safetyChecks.trend}
              changeType="increase"
              icon="shield-checkmark"
              gradient={['#4CAF50', '#81C784']}
              subtitle={`Avg ${analyticsData.safetyChecks.average}/day`}
            />
            
            <StatCard
              title="Mood Average"
              value={analyticsData.moodTracking.average.toFixed(1)}
              change={analyticsData.moodTracking.trend}
              changeType={analyticsData.moodTracking.trend > 0 ? 'increase' : 'decrease'}
              icon="happy"
              gradient={['#2196F3', '#64B5F6']}
              subtitle={`${analyticsData.moodTracking.entries} entries`}
            />
            
            <StatCard
              title="App Usage"
              value={`${Math.floor(analyticsData.appUsage.totalMinutes / 60)}h ${analyticsData.appUsage.totalMinutes % 60}m`}
              change={analyticsData.appUsage.sessionsCount}
              changeType="increase"
              icon="time"
              gradient={['#FF9800', '#FFB74D']}
              subtitle={`${analyticsData.appUsage.averageSession} min/session`}
            />
            
            <StatCard
              title="Resources Used"
              value={analyticsData.resources.accessed}
              change={analyticsData.resources.shared}
              changeType="increase"
              icon="library"
              gradient={['#9C27B0', '#BA68C8']}
              subtitle={`${analyticsData.resources.favorites} favorited`}
            />
          </View>
        </View>

        {/* Mood Tracking */}
        <View style={styles.section}>
          <MoodChart data={analyticsData.moodTracking.distribution} />
        </View>

        {/* Progress & Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Progress & Achievements</Text>
          
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <View>
                <Text style={styles.progressTitle}>Current Streak</Text>
                <Text style={styles.progressValue}>{analyticsData.progress.streakDays} days</Text>
              </View>
              <Ionicons name="flame" size={32} color="#FF6B35" />
            </View>
            
            <View style={styles.progressStats}>
              <View style={styles.progressStat}>
                <Text style={styles.progressStatValue}>{analyticsData.progress.goalsCompleted}</Text>
                <Text style={styles.progressStatLabel}>Goals Completed</Text>
              </View>
              <View style={styles.progressStat}>
                <Text style={styles.progressStatValue}>{analyticsData.progress.goalsActive}</Text>
                <Text style={styles.progressStatLabel}>Active Goals</Text>
              </View>
            </View>
          </View>

          <View style={styles.achievementsContainer}>
            <Text style={styles.achievementsTitle}>Recent Achievements</Text>
            <View style={styles.achievementsList}>
              {analyticsData.progress.achievements.map((achievement, index) => (
                <AchievementBadge key={index} achievement={achievement} />
              ))}
            </View>
          </View>
        </View>

        {/* Resource Usage */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resource Usage</Text>
          
          <View style={styles.resourceChart}>
            {Object.entries(analyticsData.resources.categories).map(([category, count], index) => (
              <View key={index} style={styles.resourceItem}>
                <View style={styles.resourceInfo}>
                  <Text style={styles.resourceCategory}>{category}</Text>
                  <Text style={styles.resourceCount}>{count} accessed</Text>
                </View>
                <View style={styles.resourceBar}>
                  <View style={[styles.resourceBarFill, { 
                    width: `${(count / Math.max(...Object.values(analyticsData.resources.categories))) * 100}%`,
                    backgroundColor: ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0'][index % 4]
                  }]} />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Emergency Usage */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Features</Text>
          
          <View style={styles.emergencyCard}>
            <View style={styles.emergencyHeader}>
              <Ionicons name="warning" size={24} color={COLORS.warning} />
              <Text style={styles.emergencyTitle}>Emergency Contacts Used</Text>
            </View>
            
            <View style={styles.emergencyStats}>
              <Text style={styles.emergencyCount}>{analyticsData.emergencyContacts.used} times</Text>
              <Text style={styles.emergencyMost}>
                Most used: {analyticsData.emergencyContacts.mostUsed}
              </Text>
              <Text style={styles.emergencyLast}>
                Last used: {analyticsData.emergencyContacts.lastUsed.toLocaleDateString()}
              </Text>
            </View>
            
            <Text style={styles.emergencyNote}>
              Remember: Emergency features are always free and available 24/7
            </Text>
          </View>
        </View>

        {/* Privacy Notice */}
        <View style={styles.privacySection}>
          <View style={styles.privacyCard}>
            <Ionicons name="lock-closed" size={20} color={COLORS.primary} />
            <View style={styles.privacyContent}>
              <Text style={styles.privacyTitle}>Privacy Protected</Text>
              <Text style={styles.privacyDescription}>
                All analytics are stored locally and encrypted. Your data never leaves your device without your explicit consent.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  timeframeSelector: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.xs,
  },
  timeframeButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.sm,
  },
  timeframeButtonActive: {
    backgroundColor: COLORS.accent,
  },
  timeframeButtonText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  timeframeButtonTextActive: {
    color: COLORS.textOnPrimary,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.base,
  },
  statCard: {
    width: (width - SPACING.lg * 2 - SPACING.base) / 2,
    borderRadius: BORDER_RADIUS.base,
    overflow: 'hidden',
    ...SHADOWS.base,
  },
  statCardGradient: {
    padding: SPACING.base,
    minHeight: 100,
  },
  statCardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  statCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  statCardTitle: {
    fontSize: FONTS.sm,
    color: COLORS.textOnPrimary,
    marginLeft: SPACING.sm,
    fontWeight: '500',
  },
  statCardValue: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    marginVertical: SPACING.xs,
  },
  statCardSubtitle: {
    fontSize: FONTS.xs,
    color: COLORS.textOnPrimary,
    opacity: 0.8,
  },
  statCardChange: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  statCardChangeText: {
    fontSize: FONTS.xs,
    color: COLORS.textOnPrimary,
    marginLeft: SPACING.xs,
    opacity: 0.9,
  },
  chartContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    ...SHADOWS.sm,
  },
  chartTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.base,
    textAlign: 'center',
  },
  moodChart: {
    gap: SPACING.sm,
  },
  moodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 30,
  },
  moodBar: {
    height: 20,
    borderRadius: BORDER_RADIUS.sm,
    minWidth: 20,
    marginRight: SPACING.sm,
  },
  moodLabel: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodLabelText: {
    fontSize: FONTS.sm,
    color: COLORS.text,
  },
  moodValue: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    marginBottom: SPACING.base,
    ...SHADOWS.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  progressTitle: {
    fontSize: FONTS.base,
    color: COLORS.text,
    fontWeight: '600',
  },
  progressValue: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.accent,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  progressStat: {
    alignItems: 'center',
  },
  progressStatValue: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  progressStatLabel: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  achievementsContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    ...SHADOWS.sm,
  },
  achievementsTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  achievementsList: {
    gap: SPACING.sm,
  },
  achievementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.base,
  },
  achievementText: {
    fontSize: FONTS.sm,
    color: COLORS.primary,
    marginLeft: SPACING.sm,
    fontWeight: '500',
  },
  resourceChart: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    ...SHADOWS.sm,
  },
  resourceItem: {
    marginBottom: SPACING.base,
  },
  resourceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  resourceCategory: {
    fontSize: FONTS.sm,
    color: COLORS.text,
    fontWeight: '500',
  },
  resourceCount: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  resourceBar: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: BORDER_RADIUS.sm,
  },
  resourceBarFill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.sm,
  },
  emergencyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    ...SHADOWS.sm,
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  emergencyTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  emergencyStats: {
    marginBottom: SPACING.base,
  },
  emergencyCount: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.warning,
    marginBottom: SPACING.xs,
  },
  emergencyMost: {
    fontSize: FONTS.sm,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  emergencyLast: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  emergencyNote: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    backgroundColor: COLORS.safeBg,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.safe,
  },
  privacySection: {
    padding: SPACING.lg,
  },
  privacyCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    ...SHADOWS.sm,
  },
  privacyContent: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  privacyTitle: {
    fontSize: FONTS.sm,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  privacyDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  // No Access Styles
  noAccessContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  noAccessCard: {
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    width: '100%',
  },
  noAccessTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    marginTop: SPACING.base,
    marginBottom: SPACING.sm,
  },
  noAccessDescription: {
    fontSize: FONTS.base,
    color: COLORS.textOnPrimary,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: SPACING.lg,
    lineHeight: 22,
  },
  featureList: {
    alignItems: 'flex-start',
    marginBottom: SPACING.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  featureText: {
    fontSize: FONTS.base,
    color: COLORS.textOnPrimary,
    marginLeft: SPACING.sm,
    opacity: 0.9,
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.textOnPrimary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
  },
  upgradeButtonText: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.accent,
    marginRight: SPACING.sm,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: FONTS.base,
    color: COLORS.textSecondary,
  },
});

export default AnalyticsDashboardScreen;
