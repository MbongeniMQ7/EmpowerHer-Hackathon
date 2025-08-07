import React, { useState, useEffect } from 'react';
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
import MonetizationService from '../../services/MonetizationService';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const PremiumFeaturesScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [subscriptionDetails, setSubscriptionDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscriptionDetails();
  }, []);

  const loadSubscriptionDetails = async () => {
    if (user) {
      const details = await MonetizationService.getSubscriptionDetails(user.uid);
      setSubscriptionDetails(details);
    }
    setLoading(false);
  };

  const checkFeatureAccess = async (featureId, screenName) => {
    const access = await MonetizationService.hasFeatureAccess(user.uid, featureId);
    
    if (access.hasAccess) {
      navigation.navigate(screenName);
    } else {
      Alert.alert(
        'Premium Feature',
        `This feature is available with a Premium subscription. Upgrade to access ${screenName} and support our mission to help more survivors.`,
        [
          { text: 'Maybe Later', style: 'cancel' },
          { 
            text: 'View Plans', 
            onPress: () => navigation.navigate('Subscription')
          }
        ]
      );
    }
  };

  const PremiumFeatureCard = ({ 
    icon, 
    title, 
    description, 
    featureId, 
    screenName, 
    gradient = [COLORS.accent, COLORS.accentLight],
    comingSoon = false 
  }) => (
    <TouchableOpacity
      style={styles.featureCard}
      onPress={() => comingSoon ? 
        Alert.alert('Coming Soon', 'This feature is being developed and will be available soon!') :
        checkFeatureAccess(featureId, screenName)
      }
      disabled={comingSoon}
    >
      <LinearGradient
        colors={gradient}
        style={styles.featureCardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.featureIconContainer}>
          <Ionicons name={icon} size={32} color={COLORS.textOnPrimary} />
          {comingSoon && (
            <View style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>Soon</Text>
            </View>
          )}
        </View>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
        
        <View style={styles.featureFooter}>
          <Ionicons name="diamond" size={16} color={COLORS.textOnPrimary} />
          <Text style={styles.premiumLabel}>Premium</Text>
          <Ionicons name="arrow-forward" size={16} color={COLORS.textOnPrimary} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const FreeFeatureCard = ({ icon, title, description, screenName }) => (
    <TouchableOpacity
      style={[styles.featureCard, styles.freeFeatureCard]}
      onPress={() => navigation.navigate(screenName)}
    >
      <View style={styles.freeFeatureContent}>
        <View style={styles.freeFeatureIconContainer}>
          <Ionicons name={icon} size={32} color={COLORS.safe} />
        </View>
        <Text style={styles.freeFeatureTitle}>{title}</Text>
        <Text style={styles.freeFeatureDescription}>{description}</Text>
        
        <View style={styles.freeFeatureFooter}>
          <Ionicons name="checkmark-circle" size={16} color={COLORS.safe} />
          <Text style={styles.freeLabel}>Always Free</Text>
          <Ionicons name="arrow-forward" size={16} color={COLORS.textSecondary} />
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text>Loading features...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isPremium = subscriptionDetails?.tier === 'premium' || 
                   subscriptionDetails?.tier === 'supporter' ||
                   subscriptionDetails?.tier === 'sponsored';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Features & Tools</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Subscription')}>
          <Ionicons name={isPremium ? "diamond" : "diamond-outline"} size={24} color={isPremium ? COLORS.accent : COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Subscription Status */}
        <View style={[styles.statusCard, isPremium ? styles.premiumStatusCard : styles.freeStatusCard]}>
          <View style={styles.statusHeader}>
            <Ionicons 
              name={isPremium ? "diamond" : "heart-outline"} 
              size={24} 
              color={isPremium ? COLORS.accent : COLORS.safe} 
            />
            <Text style={styles.statusTitle}>
              {isPremium ? `${subscriptionDetails.tier} Member` : 'Free Tier'}
            </Text>
          </View>
          <Text style={styles.statusDescription}>
            {isPremium ? 
              'Thank you for supporting our mission! You have access to all premium features.' :
              'You have access to all essential safety features. Upgrade to unlock advanced healing tools.'
            }
          </Text>
        </View>

        {/* Free Features Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Always Free Features</Text>
          <Text style={styles.sectionSubtitle}>Core safety tools that will never cost money</Text>
        </View>

        <FreeFeatureCard
          icon="call-outline"
          title="Emergency SOS"
          description="Instant help when you need it most"
          screenName="EmergencySOS"
        />

        <FreeFeatureCard
          icon="journal-outline"
          title="Basic Journaling"
          description="Document your thoughts and experiences safely"
          screenName="Journal"
        />

        <FreeFeatureCard
          icon="shield-checkmark-outline"
          title="Safety Check-ins"
          description="Regular wellness and safety monitoring"
          screenName="SafetyCheckin"
        />

        <FreeFeatureCard
          icon="folder-outline"
          title="Evidence Vault"
          description="Secure storage for important documents"
          screenName="EvidenceVault"
        />

        {/* Premium Features Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Premium Features</Text>
          <Text style={styles.sectionSubtitle}>
            {isPremium ? 'Your premium tools for growth and healing' : 'Advanced features to accelerate your healing journey'}
          </Text>
        </View>

        <PremiumFeatureCard
          icon="person"
          title="AI Mental Health Coach"
          description="Personalized support and coping strategies available 24/7"
          featureId="ai_mental_health_coaching"
          screenName="AICoaching"
          gradient={['#667eea', '#764ba2']}
        />

        <PremiumFeatureCard
          icon="trending-up"
          title="Advanced Analytics"
          description="Track your mood patterns and healing progress over time"
          featureId="advanced_mood_analytics"
          screenName="AdvancedAnalytics"
          gradient={['#f093fb', '#f5576c']}
        />

        <PremiumFeatureCard
          icon="medical"
          title="Therapy Sessions"
          description="Connect with licensed professionals specialized in trauma"
          featureId="personalized_therapy_sessions"
          screenName="TherapySessions"
          gradient={['#4facfe', '#00f2fe']}
        />

        <PremiumFeatureCard
          icon="book"
          title="Guided Growth Journeys"
          description="Structured programs for emotional healing and empowerment"
          featureId="emotional_growth_journeys"
          screenName="GrowthJourneys"
          gradient={['#43e97b', '#38f9d7']}
          comingSoon={true}
        />

        <PremiumFeatureCard
          icon="headset"
          title="Audio Therapy Library"
          description="Meditation, breathing exercises, and healing content offline"
          featureId="offline_audio_therapy"
          screenName="AudioTherapy"
          gradient={['#fa709a', '#fee140']}
          comingSoon={true}
        />

        <PremiumFeatureCard
          icon="sparkles"
          title="Personalized Affirmations"
          description="AI-generated daily affirmations tailored to your healing journey"
          featureId="custom_affirmations"
          screenName="CustomAffirmations"
          gradient={['#a8edea', '#fed6e3']}
          comingSoon={true}
        />

        {/* Call to Action */}
        {!isPremium && (
          <TouchableOpacity
            style={styles.upgradeButton}
            onPress={() => navigation.navigate('Subscription')}
          >
            <LinearGradient
              colors={[COLORS.accent, COLORS.accentLight]}
              style={styles.upgradeButtonGradient}
            >
              <Ionicons name="diamond" size={20} color={COLORS.textOnPrimary} />
              <Text style={styles.upgradeButtonText}>Unlock All Features</Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.textOnPrimary} />
            </LinearGradient>
          </TouchableOpacity>
        )}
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
  scrollContent: {
    padding: SPACING.lg,
  },
  statusCard: {
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.xl,
    ...SHADOWS.base,
  },
  freeStatusCard: {
    backgroundColor: COLORS.safeBg,
    borderColor: COLORS.safe,
    borderWidth: 1,
  },
  premiumStatusCard: {
    backgroundColor: COLORS.accentBg || COLORS.surfaceLight,
    borderColor: COLORS.accent,
    borderWidth: 1,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  statusTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  statusDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  sectionHeader: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  sectionSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  featureCard: {
    marginBottom: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    overflow: 'hidden',
    ...SHADOWS.base,
  },
  featureCardGradient: {
    padding: SPACING.lg,
  },
  freeFeatureCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.safe,
  },
  freeFeatureContent: {
    padding: SPACING.lg,
  },
  featureIconContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  freeFeatureIconContainer: {
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  comingSoonBadge: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm,
  },
  comingSoonText: {
    fontSize: FONTS.xs,
    color: COLORS.textOnPrimary,
    fontWeight: 'bold',
  },
  featureTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  freeFeatureTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  featureDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textOnPrimary,
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 20,
    marginBottom: SPACING.base,
  },
  freeFeatureDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SPACING.base,
  },
  featureFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  freeFeatureFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumLabel: {
    fontSize: FONTS.sm,
    color: COLORS.textOnPrimary,
    fontWeight: '600',
    marginHorizontal: SPACING.sm,
  },
  freeLabel: {
    fontSize: FONTS.sm,
    color: COLORS.safe,
    fontWeight: '600',
    marginHorizontal: SPACING.sm,
  },
  upgradeButton: {
    marginTop: SPACING.xl,
    borderRadius: BORDER_RADIUS.base,
    overflow: 'hidden',
  },
  upgradeButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
  },
  upgradeButtonText: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    marginHorizontal: SPACING.sm,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PremiumFeaturesScreen;
