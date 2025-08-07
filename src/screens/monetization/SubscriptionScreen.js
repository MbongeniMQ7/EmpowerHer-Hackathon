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

const SubscriptionScreen = ({ navigation }) => {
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

  const handleUpgrade = (tier) => {
    // In production, this would integrate with payment processing
    Alert.alert(
      'Upgrade Coming Soon',
      'Payment integration will be available in the next update. Thank you for supporting our mission!',
      [{ text: 'OK' }]
    );
  };

  const handleDonate = () => {
    navigation.navigate('Donation');
  };

  const FreeTierCard = () => (
    <View style={[styles.tierCard, styles.freeTierCard]}>
      <View style={styles.tierHeader}>
        <Text style={styles.tierTitle}>Free Tier</Text>
        <Text style={styles.tierSubtitle}>Always Free - Core Safety Features</Text>
      </View>
      
      <View style={styles.priceContainer}>
        <Text style={styles.price}>R0</Text>
        <Text style={styles.priceUnit}>/forever</Text>
      </View>

      <View style={styles.featuresContainer}>
        <FeatureItem icon="journal-outline" text="Basic journaling" included={true} />
        <FeatureItem icon="call-outline" text="Emergency SOS" included={true} />
        <FeatureItem icon="shield-checkmark-outline" text="Safety check-ins" included={true} />
        <FeatureItem icon="heart-outline" text="Mental health basics" included={true} />
        <FeatureItem icon="lock-closed-outline" text="Privacy controls" included={true} />
        <FeatureItem icon="folder-outline" text="Evidence vault (basic)" included={true} />
        <FeatureItem icon="people-outline" text="Support resources" included={true} />
        <FeatureItem icon="sparkles-outline" text="Basic affirmations" included={true} />
      </View>

      <TouchableOpacity style={[styles.tierButton, styles.currentTierButton]}>
        <Text style={styles.currentTierButtonText}>Current Plan</Text>
      </TouchableOpacity>
    </View>
  );

  const PremiumTierCard = () => (
    <View style={[styles.tierCard, styles.premiumTierCard]}>
      <View style={styles.premiumBadge}>
        <Text style={styles.premiumBadgeText}>Most Popular</Text>
      </View>
      
      <View style={styles.tierHeader}>
        <Text style={styles.tierTitle}>Premium</Text>
        <Text style={styles.tierSubtitle}>Enhanced healing & growth</Text>
      </View>
      
      <View style={styles.priceContainer}>
        <Text style={styles.price}>R49.99</Text>
        <Text style={styles.priceUnit}>/month</Text>
      </View>
      <Text style={styles.yearlyPrice}>or R399.99/year (33% off)</Text>

      <View style={styles.featuresContainer}>
        <Text style={styles.featuresHeader}>Everything in Free, plus:</Text>
        <FeatureItem icon="person-outline" text="Personalized therapy sessions" included={true} premium={true} />
        <FeatureItem icon="brain-outline" text="AI mental health coaching" included={true} premium={true} />
        <FeatureItem icon="book-outline" text="Custom guided journaling" included={true} premium={true} />
        <FeatureItem icon="trending-up-outline" text="Emotional growth journeys" included={true} premium={true} />
        <FeatureItem icon="headset-outline" text="Offline audio therapy" included={true} premium={true} />
        <FeatureItem icon="analytics-outline" text="Advanced mood analytics" included={true} premium={true} />
        <FeatureItem icon="star-outline" text="Custom affirmations" included={true} premium={true} />
        <FeatureItem icon="cloud-outline" text="Unlimited cloud backup" included={true} premium={true} />
      </View>

      <TouchableOpacity 
        style={[styles.tierButton, styles.upgradeButton]}
        onPress={() => handleUpgrade('premium')}
      >
        <LinearGradient
          colors={[COLORS.accent, COLORS.accentLight]}
          style={styles.upgradeButtonGradient}
        >
          <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const SupporterTierCard = () => (
    <View style={[styles.tierCard, styles.supporterTierCard]}>
      <View style={styles.tierHeader}>
        <Text style={styles.tierTitle}>Supporter</Text>
        <Text style={styles.tierSubtitle}>Help others while healing yourself</Text>
      </View>
      
      <View style={styles.priceContainer}>
        <Text style={styles.price}>R99.99</Text>
        <Text style={styles.priceUnit}>/month</Text>
      </View>

      <View style={styles.featuresContainer}>
        <Text style={styles.featuresHeader}>Everything in Premium, plus:</Text>
        <FeatureItem icon="heart" text="Support other survivors" included={true} supporter={true} />
        <FeatureItem icon="people" text="Priority community access" included={true} supporter={true} />
        <FeatureItem icon="medal-outline" text="Supporter badge & recognition" included={true} supporter={true} />
        <FeatureItem icon="gift-outline" text="Monthly impact report" included={true} supporter={true} />
      </View>

      <TouchableOpacity 
        style={[styles.tierButton, styles.supporterButton]}
        onPress={() => handleUpgrade('supporter')}
      >
        <Text style={styles.supporterButtonText}>Become a Supporter</Text>
      </TouchableOpacity>
    </View>
  );

  const FeatureItem = ({ icon, text, included, premium, supporter }) => (
    <View style={styles.featureItem}>
      <Ionicons 
        name={included ? "checkmark-circle" : "close-circle"} 
        size={16} 
        color={included ? (supporter ? COLORS.supporter : premium ? COLORS.accent : COLORS.safe) : COLORS.textLight} 
      />
      <Ionicons name={icon} size={16} color={COLORS.textSecondary} style={{ marginLeft: 8 }} />
      <Text style={[
        styles.featureText, 
        !included && styles.featureTextDisabled,
        premium && styles.premiumFeatureText,
        supporter && styles.supporterFeatureText
      ]}>
        {text}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text>Loading subscription details...</Text>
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
        <Text style={styles.headerTitle}>Choose Your Plan</Text>
        <TouchableOpacity onPress={handleDonate}>
          <Ionicons name="heart" size={24} color={COLORS.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.introContainer}>
          <Text style={styles.introTitle}>Supporting Survivors, Ethically</Text>
          <Text style={styles.introDescription}>
            Core safety features will ALWAYS be free. Premium features support our mission 
            and help us reach more survivors who need help.
          </Text>
        </View>

        <FreeTierCard />
        <PremiumTierCard />
        <SupporterTierCard />

        <View style={styles.sponsorshipInfo}>
          <Ionicons name="information-circle-outline" size={20} color={COLORS.textSecondary} />
          <Text style={styles.sponsorshipText}>
            Funded by NGOs or can't afford premium? Contact us about sponsorship programs.
          </Text>
        </View>

        <View style={styles.ethicsContainer}>
          <Text style={styles.ethicsTitle}>Our Promise</Text>
          <Text style={styles.ethicsText}>
            • Your data is NEVER sold or shared{'\n'}
            • No ads or tracking{'\n'}
            • Safety features always free{'\n'}
            • Transparent impact reporting{'\n'}
            • Support survivors worldwide
          </Text>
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
  scrollContent: {
    padding: SPACING.lg,
  },
  introContainer: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },
  introTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  introDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  tierCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.lg,
    ...SHADOWS.base,
  },
  freeTierCard: {
    borderWidth: 2,
    borderColor: COLORS.safe,
  },
  premiumTierCard: {
    borderWidth: 2,
    borderColor: COLORS.accent,
    position: 'relative',
  },
  supporterTierCard: {
    borderWidth: 2,
    borderColor: COLORS.supporter || '#FF6B6B',
  },
  premiumBadge: {
    position: 'absolute',
    top: -12,
    right: 20,
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  premiumBadgeText: {
    color: COLORS.textOnPrimary,
    fontSize: FONTS.xs,
    fontWeight: 'bold',
  },
  tierHeader: {
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  tierTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  tierSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  price: {
    fontSize: FONTS['2xl'],
    fontWeight: 'bold',
    color: COLORS.text,
  },
  priceUnit: {
    fontSize: FONTS.base,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  yearlyPrice: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.base,
  },
  featuresContainer: {
    marginBottom: SPACING.lg,
  },
  featuresHeader: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  featureText: {
    fontSize: FONTS.sm,
    color: COLORS.text,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  featureTextDisabled: {
    color: COLORS.textLight,
  },
  premiumFeatureText: {
    color: COLORS.accent,
    fontWeight: '500',
  },
  supporterFeatureText: {
    color: COLORS.supporter || '#FF6B6B',
    fontWeight: '500',
  },
  tierButton: {
    borderRadius: BORDER_RADIUS.base,
    paddingVertical: SPACING.base,
    alignItems: 'center',
  },
  currentTierButton: {
    backgroundColor: COLORS.safeBg,
  },
  currentTierButtonText: {
    color: COLORS.safe,
    fontSize: FONTS.base,
    fontWeight: '600',
  },
  upgradeButton: {
    overflow: 'hidden',
  },
  upgradeButtonGradient: {
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  upgradeButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: FONTS.base,
    fontWeight: 'bold',
  },
  supporterButton: {
    backgroundColor: COLORS.supporter || '#FF6B6B',
  },
  supporterButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: FONTS.base,
    fontWeight: 'bold',
  },
  sponsorshipInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.infoBg,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.lg,
  },
  sponsorshipText: {
    flex: 1,
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
    lineHeight: 18,
  },
  ethicsContainer: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    ...SHADOWS.sm,
  },
  ethicsTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  ethicsText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SubscriptionScreen;
