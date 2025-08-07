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
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const SafetyScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('resources');

  const emergencyContacts = [
    { id: 1, name: 'Police', number: '10111', icon: 'shield-checkmark', color: COLORS.primary },
    { id: 2, name: 'Ambulance', number: '10177', icon: 'medical', color: COLORS.error },
    { id: 3, name: 'GBV Helpline', number: '0800-428-428', icon: 'call', color: COLORS.accent },
    { id: 4, name: 'Crisis Helpline', number: '0861-322-322', icon: 'heart', color: COLORS.secondary },
  ];

  const safetyTips = [
    {
      id: 1,
      title: 'Trust Your Instincts',
      description: 'If something feels wrong, it probably is. Trust your gut feelings.',
      icon: 'bulb',
      category: 'awareness'
    },
    {
      id: 2,
      title: 'Safety Plan',
      description: 'Have a clear plan for leaving dangerous situations quickly.',
      icon: 'map',
      category: 'planning'
    },
    {
      id: 3,
      title: 'Important Documents',
      description: 'Keep copies of ID, bank cards, and important papers in a safe place.',
      icon: 'document-text',
      category: 'preparation'
    },
    {
      id: 4,
      title: 'Support Network',
      description: 'Build and maintain relationships with trusted friends and family.',
      icon: 'people',
      category: 'support'
    },
    {
      id: 5,
      title: 'Emergency Bag',
      description: 'Pack clothes, money, medicines, and essentials in a go-bag.',
      icon: 'bag',
      category: 'preparation'
    },
    {
      id: 6,
      title: 'Safe Communication',
      description: 'Use code words with trusted contacts to signal when you need help.',
      icon: 'chatbubble-ellipses',
      category: 'communication'
    },
  ];

  const resources = [
    {
      id: 1,
      name: 'Saartjie Baartman Centre',
      description: 'Shelter and support services for women and children',
      location: 'Cape Town',
      contact: '021-633-8517',
      type: 'shelter'
    },
    {
      id: 2,
      name: 'TEARS Foundation',
      description: 'Trauma counseling and support services',
      location: 'Multiple locations',
      contact: '021-424-2105',
      type: 'counseling'
    },
    {
      id: 3,
      name: 'Legal Aid SA',
      description: 'Free legal assistance and advice',
      location: 'Nationwide',
      contact: '0800-110-110',
      type: 'legal'
    },
    {
      id: 4,
      name: 'LifeLine',
      description: '24/7 crisis counseling and support',
      location: 'Nationwide',
      contact: '0861-322-322',
      type: 'counseling'
    },
  ];

  const handleEmergencyCall = (number, name) => {
    Alert.alert(
      'Emergency Call',
      `Do you want to call ${name} (${number})?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log(`Calling ${number}`) },
      ]
    );
  };

  const getResourceIcon = (type) => {
    switch (type) {
      case 'shelter': return 'home';
      case 'counseling': return 'chatbubble-ellipses';
      case 'legal': return 'library';
      default: return 'information-circle';
    }
  };

  const renderTab = (tabId, title, icon) => (
    <TouchableOpacity
      style={[styles.tab, activeTab === tabId && styles.activeTab]}
      onPress={() => setActiveTab(tabId)}
    >
      <Ionicons
        name={icon}
        size={20}
        color={activeTab === tabId ? COLORS.primary : COLORS.textSecondary}
      />
      <Text
        style={[
          styles.tabText,
          activeTab === tabId && styles.activeTabText
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  const renderEmergencyContacts = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Emergency Contacts</Text>
      <View style={styles.emergencyGrid}>
        {emergencyContacts.map((contact) => (
          <TouchableOpacity
            key={contact.id}
            style={[styles.emergencyCard, { borderLeftColor: contact.color }]}
            onPress={() => handleEmergencyCall(contact.number, contact.name)}
          >
            <View style={[styles.emergencyIcon, { backgroundColor: `${contact.color}20` }]}>
              <Ionicons name={contact.icon} size={24} color={contact.color} />
            </View>
            <View style={styles.emergencyInfo}>
              <Text style={styles.emergencyName}>{contact.name}</Text>
              <Text style={styles.emergencyNumber}>{contact.number}</Text>
            </View>
            <Ionicons name="call" size={20} color={contact.color} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderSafetyTips = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Safety Tips</Text>
      <View style={styles.tipsGrid}>
        {safetyTips.map((tip) => (
          <View key={tip.id} style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <Ionicons name={tip.icon} size={20} color={COLORS.accent} />
              <Text style={styles.tipCategory}>{tip.category}</Text>
            </View>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipDescription}>{tip.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderResources = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Support Resources</Text>
      <View style={styles.resourcesList}>
        {resources.map((resource) => (
          <TouchableOpacity key={resource.id} style={styles.resourceCard}>
            <View style={styles.resourceIcon}>
              <Ionicons 
                name={getResourceIcon(resource.type)} 
                size={24} 
                color={COLORS.primary} 
              />
            </View>
            <View style={styles.resourceInfo}>
              <Text style={styles.resourceName}>{resource.name}</Text>
              <Text style={styles.resourceDescription}>{resource.description}</Text>
              <View style={styles.resourceMeta}>
                <Text style={styles.resourceLocation}>📍 {resource.location}</Text>
                <Text style={styles.resourceContact}>📞 {resource.contact}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.textLight} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Safety Center</Text>
        <Text style={styles.headerSubtitle}>Your safety is our priority</Text>
      </View>

      {/* Emergency SOS */}
      <View style={styles.sosSection}>
        <TouchableOpacity 
          style={styles.sosButton}
          onPress={() => navigation.navigate('EmergencySOS')}
        >
          <LinearGradient
            colors={[COLORS.error, '#ff6b6b']}
            style={styles.sosGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="warning" size={28} color={COLORS.surface} />
            <Text style={styles.sosText}>EMERGENCY SOS</Text>
            <Text style={styles.sosSubtext}>Tap for immediate help</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {renderTab('resources', 'Resources', 'library')}
        {renderTab('contacts', 'Contacts', 'call')}
        {renderTab('tips', 'Safety Tips', 'shield-checkmark')}
      </View>

      {/* Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'resources' && renderResources()}
        {activeTab === 'contacts' && renderEmergencyContacts()}
        {activeTab === 'tips' && renderSafetyTips()}
        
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
  sosSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sosButton: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  sosGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  sosText: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.surface,
    marginTop: SPACING.sm,
  },
  sosSubtext: {
    fontSize: FONTS.sm,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.base,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
    marginHorizontal: 4,
  },
  activeTab: {
    backgroundColor: `${COLORS.primary}15`,
  },
  tabText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  emergencyGrid: {
    gap: SPACING.base,
  },
  emergencyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    ...SHADOWS.sm,
  },
  emergencyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
  },
  emergencyInfo: {
    flex: 1,
  },
  emergencyName: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  emergencyNumber: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  tipsGrid: {
    gap: SPACING.base,
  },
  tipCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    ...SHADOWS.sm,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  tipCategory: {
    fontSize: FONTS.xs,
    color: COLORS.accent,
    textTransform: 'uppercase',
    fontWeight: '600',
    marginLeft: SPACING.sm,
  },
  tipTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  tipDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  resourcesList: {
    gap: SPACING.base,
  },
  resourceCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceName: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  resourceDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  resourceMeta: {
    marginTop: SPACING.xs,
  },
  resourceLocation: {
    fontSize: FONTS.xs,
    color: COLORS.textLight,
  },
  resourceContact: {
    fontSize: FONTS.xs,
    color: COLORS.textLight,
    marginTop: 2,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});

export default SafetyScreen;
