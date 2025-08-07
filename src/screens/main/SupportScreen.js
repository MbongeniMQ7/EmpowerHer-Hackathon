import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const SupportScreen = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', title: 'All', icon: 'apps' },
    { id: 'crisis', title: 'Crisis', icon: 'warning' },
    { id: 'counseling', title: 'Counseling', icon: 'chatbubble-ellipses' },
    { id: 'legal', title: 'Legal', icon: 'library' },
    { id: 'shelter', title: 'Shelter', icon: 'home' },
  ];

  const supportResources = [
    {
      id: 1,
      name: 'GBV Command Centre',
      description: '24/7 crisis helpline for gender-based violence survivors',
      phone: '0800-428-428',
      website: 'https://gbvcc.org.za',
      category: 'crisis',
      type: 'Government',
      available: '24/7',
      languages: 'All official languages',
      icon: 'call'
    },
    {
      id: 2,
      name: 'TEARS Foundation',
      description: 'Trauma counseling and support services',
      phone: '021-424-2105',
      email: 'info@tears.org.za',
      category: 'counseling',
      type: 'NGO',
      available: 'Mon-Fri 8AM-5PM',
      location: 'Cape Town',
      icon: 'heart'
    },
    {
      id: 3,
      name: 'Legal Aid SA',
      description: 'Free legal assistance and advice for survivors',
      phone: '0800-110-110',
      website: 'https://legal-aid.co.za',
      category: 'legal',
      type: 'Government',
      available: '24/7',
      services: 'Legal advice, court support',
      icon: 'library'
    },
    {
      id: 4,
      name: 'Saartjie Baartman Centre',
      description: 'Safe shelter and comprehensive support services',
      phone: '021-633-8517',
      email: 'info@saartjiebaartmancentre.org.za',
      category: 'shelter',
      type: 'NGO',
      available: '24/7',
      location: 'Cape Town',
      icon: 'home'
    },
    {
      id: 5,
      name: 'LifeLine',
      description: '24-hour crisis counseling and suicide prevention',
      phone: '0861-322-322',
      category: 'crisis',
      type: 'NGO',
      available: '24/7',
      services: 'Crisis counseling, suicide prevention',
      icon: 'medical'
    },
    {
      id: 6,
      name: 'Childline SA',
      description: 'Support for children and young people',
      phone: '0800-055-555',
      category: 'crisis',
      type: 'NGO',
      available: '24/7',
      ageGroup: 'Children & Youth',
      icon: 'people'
    },
    {
      id: 7,
      name: 'Rape Crisis Cape Town',
      description: 'Specialized support for sexual violence survivors',
      phone: '021-447-9762',
      email: 'info@rapecrisis.org.za',
      category: 'counseling',
      type: 'NGO',
      available: 'Mon-Fri 9AM-4PM',
      location: 'Cape Town',
      icon: 'shield-checkmark'
    },
    {
      id: 8,
      name: 'Families SA',
      description: 'Family violence intervention and support',
      phone: '011-476-7031',
      category: 'counseling',
      type: 'NGO',
      available: 'Mon-Fri 8AM-5PM',
      location: 'Johannesburg',
      icon: 'people-circle'
    }
  ];

  const quickActions = [
    {
      title: 'Emergency Call',
      subtitle: 'Immediate help needed',
      icon: 'call',
      color: COLORS.error,
      action: () => handleEmergencyCall()
    },
    {
      title: 'Find Counselor',
      subtitle: 'Professional support',
      icon: 'chatbubble-ellipses',
      color: COLORS.accent,
      action: () => navigation.navigate('SupportMap')
    },
    {
      title: 'Legal Aid',
      subtitle: 'Free legal assistance',
      icon: 'library',
      color: COLORS.primary,
      action: () => handleLegalAid()
    },
    {
      title: 'Safe Shelter',
      subtitle: 'Emergency accommodation',
      icon: 'home',
      color: COLORS.secondary,
      action: () => handleShelterInfo()
    }
  ];

  const filteredResources = activeCategory === 'all' 
    ? supportResources 
    : supportResources.filter(resource => resource.category === activeCategory);

  const handlePhoneCall = (phone, name) => {
    Alert.alert(
      'Call Support',
      `Do you want to call ${name} at ${phone}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => Linking.openURL(`tel:${phone}`) },
      ]
    );
  };

  const handleWebsite = (url, name) => {
    Linking.openURL(url);
  };

  const handleEmail = (email, name) => {
    Linking.openURL(`mailto:${email}?subject=Support Request`);
  };

  const handleEmergencyCall = () => {
    Alert.alert(
      'Emergency Support',
      'Choose an emergency support option:',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Police (10111)', onPress: () => Linking.openURL('tel:10111') },
        { text: 'GBV Helpline', onPress: () => Linking.openURL('tel:0800428428') },
      ]
    );
  };

  const handleLegalAid = () => {
    Alert.alert(
      'Legal Aid Information',
      'Legal Aid SA provides free legal assistance to those who cannot afford it. You can call 0800-110-110 for immediate help or visit their website.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => Linking.openURL('tel:0800110110') },
        { text: 'Visit Website', onPress: () => Linking.openURL('https://legal-aid.co.za') },
      ]
    );
  };

  const handleShelterInfo = () => {
    Alert.alert(
      'Emergency Shelter',
      'If you need immediate safe accommodation, please contact:\n\n• GBV Command Centre: 0800-428-428\n• Saartjie Baartman Centre: 021-633-8517',
      [
        { text: 'OK' },
      ]
    );
  };

  const getCategoryIcon = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : 'information-circle';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Support Resources</Text>
        <Text style={styles.headerSubtitle}>You're not alone - help is available</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickActionCard, { borderTopColor: action.color }]}
                onPress={action.action}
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

        {/* Category Filter */}
        <View style={styles.categoriesSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  activeCategory === category.id && styles.activeCategoryButton
                ]}
                onPress={() => setActiveCategory(category.id)}
              >
                <Ionicons
                  name={category.icon}
                  size={16}
                  color={activeCategory === category.id ? COLORS.surface : COLORS.primary}
                />
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === category.id && styles.activeCategoryText
                  ]}
                >
                  {category.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Support Resources */}
        <View style={styles.resourcesSection}>
          <Text style={styles.sectionTitle}>
            Support Organizations ({filteredResources.length})
          </Text>
          
          {filteredResources.map((resource) => (
            <View key={resource.id} style={styles.resourceCard}>
              <View style={styles.resourceHeader}>
                <View style={styles.resourceIconContainer}>
                  <Ionicons name={resource.icon} size={20} color={COLORS.primary} />
                </View>
                <View style={styles.resourceInfo}>
                  <Text style={styles.resourceName}>{resource.name}</Text>
                  <Text style={styles.resourceType}>{resource.type}</Text>
                </View>
                <View style={styles.categoryBadge}>
                  <Ionicons name={getCategoryIcon(resource.category)} size={12} color={COLORS.accent} />
                </View>
              </View>
              
              <Text style={styles.resourceDescription}>{resource.description}</Text>
              
              <View style={styles.resourceMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="time" size={14} color={COLORS.textSecondary} />
                  <Text style={styles.metaText}>{resource.available}</Text>
                </View>
                {resource.location && (
                  <View style={styles.metaItem}>
                    <Ionicons name="location" size={14} color={COLORS.textSecondary} />
                    <Text style={styles.metaText}>{resource.location}</Text>
                  </View>
                )}
                {resource.languages && (
                  <View style={styles.metaItem}>
                    <Ionicons name="language" size={14} color={COLORS.textSecondary} />
                    <Text style={styles.metaText}>{resource.languages}</Text>
                  </View>
                )}
              </View>

              <View style={styles.resourceActions}>
                {resource.phone && (
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handlePhoneCall(resource.phone, resource.name)}
                  >
                    <Ionicons name="call" size={16} color={COLORS.primary} />
                    <Text style={styles.actionText}>Call</Text>
                  </TouchableOpacity>
                )}
                {resource.email && (
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleEmail(resource.email, resource.name)}
                  >
                    <Ionicons name="mail" size={16} color={COLORS.accent} />
                    <Text style={styles.actionText}>Email</Text>
                  </TouchableOpacity>
                )}
                {resource.website && (
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleWebsite(resource.website, resource.name)}
                  >
                    <Ionicons name="globe" size={16} color={COLORS.secondary} />
                    <Text style={styles.actionText}>Website</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Emergency Notice */}
        <View style={styles.emergencyNotice}>
          <LinearGradient
            colors={[`${COLORS.error}15`, `${COLORS.error}05`]}
            style={styles.emergencyGradient}
          >
            <Ionicons name="warning" size={24} color={COLORS.error} />
            <View style={styles.emergencyText}>
              <Text style={styles.emergencyTitle}>In Immediate Danger?</Text>
              <Text style={styles.emergencyDescription}>
                If you are in immediate danger, call emergency services or use the Emergency SOS feature.
              </Text>
            </View>
          </LinearGradient>
          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={() => navigation.navigate('EmergencySOS')}
          >
            <Text style={styles.emergencyButtonText}>Emergency SOS</Text>
          </TouchableOpacity>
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
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
  },
  headerTitle: {
    fontSize: FONTS['2xl'],
    fontWeight: 'bold',
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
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
    gap: SPACING.base,
  },
  quickActionCard: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    alignItems: 'center',
    borderTopWidth: 3,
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
  categoriesSection: {
    marginBottom: SPACING.xl,
  },
  categoriesScroll: {
    paddingHorizontal: SPACING.lg,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.base,
    marginRight: SPACING.sm,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: `${COLORS.primary}20`,
  },
  activeCategoryButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: FONTS.sm,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  activeCategoryText: {
    color: COLORS.surface,
  },
  resourcesSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  resourceCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    marginBottom: SPACING.base,
    ...SHADOWS.sm,
  },
  resourceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  resourceIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceName: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  resourceType: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  categoryBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: `${COLORS.accent}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resourceDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
  resourceMeta: {
    marginBottom: SPACING.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaText: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  resourceActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
    backgroundColor: COLORS.surfaceLight,
  },
  actionText: {
    fontSize: FONTS.xs,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SPACING.xs,
  },
  emergencyNotice: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
    borderRadius: BORDER_RADIUS.base,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  emergencyGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.base,
  },
  emergencyText: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  emergencyTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.error,
  },
  emergencyDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  emergencyButton: {
    backgroundColor: COLORS.error,
    alignItems: 'center',
    paddingVertical: SPACING.base,
  },
  emergencyButtonText: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.surface,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});

export default SupportScreen;
