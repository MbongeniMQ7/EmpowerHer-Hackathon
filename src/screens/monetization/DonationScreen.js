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
import MonetizationService from '../../services/MonetizationService';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const DonationScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const predefinedAmounts = [
    { amount: 25, description: 'Buy a coffee' },
    { amount: 50, description: 'Support a survivor' },
    { amount: 100, description: 'Fund safety resources' },
    { amount: 200, description: 'Sponsor therapy session' },
    { amount: 500, description: 'Champion of healing' },
  ];

  const handleDonation = async (amount) => {
    setLoading(true);
    
    try {
      // In production, this would integrate with payment processing
      const result = await MonetizationService.recordDonation(
        user.uid, 
        amount, 
        'ZAR', 
        'Supporting survivors through Nokaneng'
      );

      if (result.success) {
        Alert.alert(
          '💜 Thank You!',
          `Your R${amount} donation will help us support more survivors. Your generosity makes healing possible for those who need it most.`,
          [
            {
              text: 'Share Impact',
              onPress: () => {
                // Could integrate with social sharing
                Alert.alert('Coming Soon', 'Social sharing feature will be available soon!');
              }
            },
            { text: 'Continue', style: 'default' }
          ]
        );
      } else {
        Alert.alert('Donation Error', 'Unable to process donation. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const AmountCard = ({ amount, description, onPress, selected }) => (
    <TouchableOpacity
      style={[styles.amountCard, selected && styles.amountCardSelected]}
      onPress={onPress}
    >
      <View style={styles.amountCardHeader}>
        <Text style={[styles.amountText, selected && styles.amountTextSelected]}>
          R{amount}
        </Text>
        <Ionicons 
          name={selected ? "heart" : "heart-outline"} 
          size={20} 
          color={selected ? COLORS.textOnPrimary : COLORS.accent} 
        />
      </View>
      <Text style={[styles.amountDescription, selected && styles.amountDescriptionSelected]}>
        {description}
      </Text>
    </TouchableOpacity>
  );

  const ImpactStory = ({ icon, title, description, color }) => (
    <View style={styles.impactCard}>
      <View style={[styles.impactIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <View style={styles.impactContent}>
        <Text style={styles.impactTitle}>{title}</Text>
        <Text style={styles.impactDescription}>{description}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support Our Mission</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.heroSection}
        >
          <Ionicons name="heart" size={48} color={COLORS.textOnPrimary} />
          <Text style={styles.heroTitle}>Every Contribution Matters</Text>
          <Text style={styles.heroDescription}>
            Help us keep essential safety features free while supporting survivors worldwide
          </Text>
        </LinearGradient>

        {/* Donation Amounts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose an Amount</Text>
          <Text style={styles.sectionDescription}>
            Any amount helps us support more survivors and improve our services
          </Text>

          <View style={styles.amountsGrid}>
            {predefinedAmounts.map((item) => (
              <AmountCard
                key={item.amount}
                amount={item.amount}
                description={item.description}
                selected={selectedAmount === item.amount}
                onPress={() => setSelectedAmount(item.amount)}
              />
            ))}
          </View>

          {/* Custom Amount Option */}
          <TouchableOpacity 
            style={[styles.customAmountCard, customAmount && styles.customAmountCardSelected]}
            onPress={() => {
              Alert.prompt(
                'Custom Amount',
                'Enter your preferred donation amount (ZAR)',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'OK',
                    onPress: (value) => {
                      if (value && !isNaN(value) && parseFloat(value) > 0) {
                        setCustomAmount(value);
                        setSelectedAmount(null);
                      }
                    }
                  }
                ],
                'plain-text',
                customAmount
              );
            }}
          >
            <Ionicons name="create-outline" size={20} color={COLORS.accent} />
            <Text style={styles.customAmountText}>
              {customAmount ? `R${customAmount} (Custom)` : 'Enter Custom Amount'}
            </Text>
            <Ionicons name="arrow-forward" size={16} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Impact Stories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Impact</Text>
          <Text style={styles.sectionDescription}>
            Here's how your support directly helps survivors
          </Text>

          <ImpactStory
            icon="shield-checkmark"
            title="R25 - Safety First"
            description="Helps maintain our secure servers and emergency services for one day"
            color={COLORS.safe}
          />

          <ImpactStory
            icon="people"
            title="R100 - Community Support"
            description="Sponsors a survivor's access to premium healing tools for a month"
            color={COLORS.accent}
          />

          <ImpactStory
            icon="heart-circle"
            title="R200 - Therapy Access"
            description="Funds a professional counseling session for someone in need"
            color="#FF6B6B"
          />

          <ImpactStory
            icon="globe"
            title="R500 - Global Reach"
            description="Helps us translate the app and expand to new countries"
            color="#4ECDC4"
          />
        </View>

        {/* Transparency */}
        <View style={styles.transparencySection}>
          <Text style={styles.transparencyTitle}>100% Transparent</Text>
          <View style={styles.transparencyItem}>
            <Ionicons name="pie-chart" size={16} color={COLORS.textSecondary} />
            <Text style={styles.transparencyText}>
              80% goes directly to survivor support services
            </Text>
          </View>
          <View style={styles.transparencyItem}>
            <Ionicons name="server" size={16} color={COLORS.textSecondary} />
            <Text style={styles.transparencyText}>
              15% maintains secure infrastructure and development
            </Text>
          </View>
          <View style={styles.transparencyItem}>
            <Ionicons name="trending-up" size={16} color={COLORS.textSecondary} />
            <Text style={styles.transparencyText}>
              5% reserved for expansion to help more survivors globally
            </Text>
          </View>
        </View>

        {/* Donate Button */}
        <TouchableOpacity
          style={[
            styles.donateButton,
            !(selectedAmount || customAmount) && styles.donateButtonDisabled
          ]}
          onPress={() => {
            const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
            if (amount) {
              handleDonation(amount);
            }
          }}
          disabled={!(selectedAmount || customAmount) || loading}
        >
          <LinearGradient
            colors={!(selectedAmount || customAmount) ? 
              [COLORS.textLight, COLORS.textLight] : 
              ['#667eea', '#764ba2']
            }
            style={styles.donateButtonGradient}
          >
            <Ionicons name="heart" size={20} color={COLORS.textOnPrimary} />
            <Text style={styles.donateButtonText}>
              {loading ? 'Processing...' : 
               `Donate R${customAmount || selectedAmount || '0'}`}
            </Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.textOnPrimary} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Alternative Ways to Help */}
        <View style={styles.alternativeSection}>
          <Text style={styles.alternativeTitle}>Other Ways to Help</Text>
          
          <TouchableOpacity style={styles.alternativeOption}>
            <Ionicons name="share-social" size={20} color={COLORS.accent} />
            <Text style={styles.alternativeText}>Share Nokaneng with others</Text>
            <Ionicons name="arrow-forward" size={16} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.alternativeOption}
            onPress={() => navigation.navigate('Subscription')}
          >
            <Ionicons name="diamond" size={20} color={COLORS.accent} />
            <Text style={styles.alternativeText}>Upgrade to Premium</Text>
            <Ionicons name="arrow-forward" size={16} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.alternativeOption}>
            <Ionicons name="star" size={20} color={COLORS.accent} />
            <Text style={styles.alternativeText}>Leave a review</Text>
            <Ionicons name="arrow-forward" size={16} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            💜 Thank you for being part of our mission to support survivors and create safer communities worldwide.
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
    paddingBottom: SPACING.xl,
  },
  heroSection: {
    padding: SPACING.xl,
    alignItems: 'center',
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
  },
  heroTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    marginTop: SPACING.base,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  heroDescription: {
    fontSize: FONTS.base,
    color: COLORS.textOnPrimary,
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 22,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  sectionDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
    lineHeight: 18,
  },
  amountsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.base,
  },
  amountCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    width: '48%',
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  amountCardSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent,
  },
  amountCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  amountText: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  amountTextSelected: {
    color: COLORS.textOnPrimary,
  },
  amountDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  amountDescriptionSelected: {
    color: COLORS.textOnPrimary,
    opacity: 0.9,
  },
  customAmountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    ...SHADOWS.sm,
  },
  customAmountCardSelected: {
    borderColor: COLORS.accent,
  },
  customAmountText: {
    flex: 1,
    fontSize: FONTS.base,
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  impactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  impactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
  },
  impactContent: {
    flex: 1,
  },
  impactTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  impactDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  transparencySection: {
    backgroundColor: COLORS.surface,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    ...SHADOWS.sm,
  },
  transparencyTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.base,
    textAlign: 'center',
  },
  transparencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  transparencyText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
    flex: 1,
    lineHeight: 18,
  },
  donateButton: {
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    overflow: 'hidden',
  },
  donateButtonDisabled: {
    opacity: 0.5,
  },
  donateButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
  },
  donateButtonText: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    marginHorizontal: SPACING.sm,
  },
  alternativeSection: {
    padding: SPACING.lg,
  },
  alternativeTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  alternativeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  alternativeText: {
    flex: 1,
    fontSize: FONTS.base,
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  footer: {
    padding: SPACING.lg,
    alignItems: 'center',
  },
  footerText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});

export default DonationScreen;
