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

const ContentMarketplaceScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [ownedContent, setOwnedContent] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadOwnedContent();
  }, []);

  const loadOwnedContent = async () => {
    // In production, this would fetch user's purchased content
    setOwnedContent([]);
  };

  const handleContentPurchase = async (contentId, amount, contentType) => {
    setLoading(true);
    
    try {
      const result = await MonetizationService.recordContentPurchase(
        user.uid,
        contentId,
        amount,
        contentType
      );

      if (result.success) {
        Alert.alert(
          'Purchase Successful! 🎉',
          'Content has been added to your library. Thank you for supporting our professional partners.',
          [{ text: 'Access Now', onPress: () => {
            // Navigate to content or refresh library
            loadOwnedContent();
          }}]
        );
      } else {
        Alert.alert('Purchase Error', 'Unable to complete purchase. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const ContentCard = ({ 
    id,
    title, 
    description, 
    price, 
    type, 
    provider, 
    rating, 
    duration,
    category,
    gradient,
    icon,
    owned = false
  }) => (
    <View style={styles.contentCard}>
      <LinearGradient
        colors={gradient}
        style={styles.contentCardHeader}
      >
        <View style={styles.contentCardHeaderContent}>
          <Ionicons name={icon} size={32} color={COLORS.textOnPrimary} />
          <View style={styles.contentType}>
            <Text style={styles.contentTypeText}>{type}</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.contentCardBody}>
        <Text style={styles.contentTitle}>{title}</Text>
        <Text style={styles.contentProvider}>by {provider}</Text>
        <Text style={styles.contentDescription}>{description}</Text>

        <View style={styles.contentMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.metaText}>{rating}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={14} color={COLORS.textSecondary} />
            <Text style={styles.metaText}>{duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="bookmark-outline" size={14} color={COLORS.textSecondary} />
            <Text style={styles.metaText}>{category}</Text>
          </View>
        </View>

        <View style={styles.contentFooter}>
          <Text style={styles.contentPrice}>R{price}</Text>
          <TouchableOpacity
            style={[styles.purchaseButton, owned && styles.purchaseButtonOwned]}
            onPress={() => owned ? null : handleContentPurchase(id, price, type)}
            disabled={owned || loading}
          >
            <Text style={[styles.purchaseButtonText, owned && styles.purchaseButtonTextOwned]}>
              {owned ? 'Owned' : 'Purchase'}
            </Text>
            <Ionicons 
              name={owned ? "checkmark-circle" : "arrow-forward"} 
              size={16} 
              color={owned ? COLORS.safe : COLORS.textOnPrimary} 
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const categoryFilter = [
    { id: 'all', name: 'All Content', icon: 'apps' },
    { id: 'therapy', name: 'Therapy', icon: 'medical' },
    { id: 'mindfulness', name: 'Mindfulness', icon: 'leaf' },
    { id: 'courses', name: 'Courses', icon: 'school' },
    { id: 'support', name: 'Support', icon: 'people' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const marketplaceContent = [
    {
      id: 'therapy_001',
      title: 'Trauma-Informed Therapy Session',
      description: '50-minute session with a licensed trauma specialist',
      price: 299.99,
      type: 'Therapy Session',
      provider: 'Dr. Sarah Williams',
      rating: 4.9,
      duration: '50 min',
      category: 'therapy',
      gradient: ['#667eea', '#764ba2'],
      icon: 'medical',
    },
    {
      id: 'course_001',
      title: 'Healing from Trauma: A Complete Course',
      description: 'Comprehensive 8-week program for survivors',
      price: 149.99,
      type: 'Course',
      provider: 'Healing Hearts Institute',
      rating: 4.8,
      duration: '8 weeks',
      category: 'courses',
      gradient: ['#f093fb', '#f5576c'],
      icon: 'school',
    },
    {
      id: 'mindfulness_001',
      title: 'Daily Mindfulness for Survivors',
      description: 'Guided meditations and breathing exercises',
      price: 49.99,
      type: 'Audio Series',
      provider: 'Mindful Recovery',
      rating: 4.7,
      duration: '30 days',
      category: 'mindfulness',
      gradient: ['#4facfe', '#00f2fe'],
      icon: 'leaf',
    },
    {
      id: 'support_001',
      title: 'Virtual Support Group Access',
      description: 'Monthly access to facilitated support groups',
      price: 89.99,
      type: 'Support Group',
      provider: 'Together We Heal',
      rating: 4.9,
      duration: '1 month',
      category: 'support',
      gradient: ['#43e97b', '#38f9d7'],
      icon: 'people',
    },
    {
      id: 'therapy_002',
      title: 'EMDR Therapy Preparation Kit',
      description: 'Self-paced preparation for EMDR therapy',
      price: 79.99,
      type: 'Preparation Kit',
      provider: 'Dr. Michael Chen',
      rating: 4.6,
      duration: '2 hours',
      category: 'therapy',
      gradient: ['#fa709a', '#fee140'],
      icon: 'eye',
    },
    {
      id: 'course_002',
      title: 'Building Healthy Relationships',
      description: 'Learn to create safe and supportive connections',
      price: 99.99,
      type: 'Workshop',
      provider: 'Relationship Recovery',
      rating: 4.8,
      duration: '4 weeks',
      category: 'courses',
      gradient: ['#a8edea', '#fed6e3'],
      icon: 'heart',
    },
  ];

  const filteredContent = selectedCategory === 'all' 
    ? marketplaceContent 
    : marketplaceContent.filter(item => item.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Content Marketplace</Text>
        <TouchableOpacity onPress={() => Alert.alert('Coming Soon', 'Search feature will be available soon!')}>
          <Ionicons name="search" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Hero Section */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.heroSection}
        >
          <Text style={styles.heroTitle}>Professional Support</Text>
          <Text style={styles.heroDescription}>
            Connect with licensed professionals and access premium healing content
          </Text>
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>50+</Text>
              <Text style={styles.heroStatLabel}>Professionals</Text>
            </View>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>100%</Text>
              <Text style={styles.heroStatLabel}>Licensed</Text>
            </View>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatNumber}>24/7</Text>
              <Text style={styles.heroStatLabel}>Available</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Category Filter */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Browse Categories</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScrollContent}
          >
            {categoryFilter.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.id && styles.categoryChipActive
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Ionicons 
                  name={category.icon} 
                  size={16} 
                  color={selectedCategory === category.id ? COLORS.textOnPrimary : COLORS.textSecondary} 
                />
                <Text style={[
                  styles.categoryChipText,
                  selectedCategory === category.id && styles.categoryChipTextActive
                ]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Content Grid */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'all' ? 'All Content' : categoryFilter.find(c => c.id === selectedCategory)?.name}
          </Text>
          
          {filteredContent.map((content) => (
            <ContentCard
              key={content.id}
              {...content}
              owned={ownedContent.includes(content.id)}
            />
          ))}
        </View>

        {/* Professional Partnership */}
        <View style={styles.partnershipSection}>
          <Text style={styles.partnershipTitle}>Our Professional Partners</Text>
          <Text style={styles.partnershipDescription}>
            All content providers are licensed professionals specialized in trauma-informed care. 
            Your purchases directly support these experts while funding our free safety features.
          </Text>
          
          <View style={styles.partnershipBenefits}>
            <View style={styles.benefitItem}>
              <Ionicons name="shield-checkmark" size={20} color={COLORS.safe} />
              <Text style={styles.benefitText}>Licensed & Verified</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="heart" size={20} color={COLORS.accent} />
              <Text style={styles.benefitText}>Trauma-Informed</Text>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="globe" size={20} color={COLORS.secondary} />
              <Text style={styles.benefitText}>Supports Global Mission</Text>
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
  heroSection: {
    padding: SPACING.xl,
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    marginBottom: SPACING.sm,
  },
  heroDescription: {
    fontSize: FONTS.base,
    color: COLORS.textOnPrimary,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: SPACING.lg,
    lineHeight: 22,
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  heroStat: {
    alignItems: 'center',
  },
  heroStatNumber: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
  },
  heroStatLabel: {
    fontSize: FONTS.sm,
    color: COLORS.textOnPrimary,
    opacity: 0.8,
  },
  categorySection: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  categoryScrollContent: {
    paddingRight: SPACING.lg,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.xl,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  categoryChipText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: COLORS.textOnPrimary,
  },
  contentSection: {
    padding: SPACING.lg,
  },
  contentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
    ...SHADOWS.base,
  },
  contentCardHeader: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  contentCardHeaderContent: {
    alignItems: 'center',
  },
  contentType: {
    position: 'absolute',
    top: 10,
    right: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  contentTypeText: {
    fontSize: FONTS.xs,
    color: COLORS.textOnPrimary,
    fontWeight: 'bold',
  },
  contentCardBody: {
    padding: SPACING.base,
  },
  contentTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  contentProvider: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  contentDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.base,
  },
  contentMeta: {
    flexDirection: 'row',
    marginBottom: SPACING.base,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.base,
  },
  metaText: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  contentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contentPrice: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.accent,
  },
  purchaseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
  },
  purchaseButtonOwned: {
    backgroundColor: COLORS.safeBg,
    borderWidth: 1,
    borderColor: COLORS.safe,
  },
  purchaseButtonText: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.textOnPrimary,
    marginRight: SPACING.xs,
  },
  purchaseButtonTextOwned: {
    color: COLORS.safe,
  },
  partnershipSection: {
    backgroundColor: COLORS.surface,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    ...SHADOWS.sm,
  },
  partnershipTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  partnershipDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.base,
  },
  partnershipBenefits: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  benefitItem: {
    alignItems: 'center',
    flex: 1,
  },
  benefitText: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
});

export default ContentMarketplaceScreen;
