import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useContext(AuthContext);
  const [notifications, setNotifications] = useState(true);
  const [locationSharing, setLocationSharing] = useState(false);
  const [biometrics, setBiometrics] = useState(false);

  const profileSections = [
    {
      title: 'Premium & Support',
      items: [
        { icon: 'diamond-outline', title: 'Premium Features', subtitle: 'Unlock advanced healing tools', action: 'premium' },
        { icon: 'card-outline', title: 'Subscription', subtitle: 'Manage your plan & billing', action: 'subscription' },
        { icon: 'heart-outline', title: 'Support Our Mission', subtitle: 'Help other survivors', action: 'donate' },
        { icon: 'storefront-outline', title: 'Content Marketplace', subtitle: 'Therapy sessions & courses', action: 'marketplace' },
      ]
    },
    {
      title: 'Account',
      items: [
        { icon: 'person-outline', title: 'Personal Information', subtitle: 'Update your details', action: 'editProfile' },
        { icon: 'shield-checkmark-outline', title: 'Privacy & Security', subtitle: 'Manage your privacy settings', action: 'privacy' },
        { icon: 'notifications-outline', title: 'Notification Settings', subtitle: 'Customize your alerts', action: 'notifications' },
        { icon: 'location-outline', title: 'Emergency Contacts', subtitle: 'Manage trusted contacts', action: 'contacts' },
      ]
    },
    {
      title: 'Safety',
      items: [
        { icon: 'warning-outline', title: 'Safety Plan', subtitle: 'Review your safety strategy', action: 'safetyPlan' },
        { icon: 'document-text-outline', title: 'Evidence Vault', subtitle: 'Secure document storage', action: 'evidence' },
        { icon: 'location-outline', title: 'Safe Locations', subtitle: 'Manage your safe places', action: 'safeLocations' },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: 'help-circle-outline', title: 'Help & Support', subtitle: 'Get help and answers', action: 'help' },
        { icon: 'chatbubble-outline', title: 'Feedback', subtitle: 'Share your thoughts with us', action: 'feedback' },
        { icon: 'information-circle-outline', title: 'About Nokaneng', subtitle: 'Learn about our mission', action: 'about' },
      ]
    }
  ];

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: logout },
      ]
    );
  };

  const handleSectionAction = (action) => {
    switch (action) {
      case 'premium':
        navigation.navigate('PremiumFeatures');
        break;
      case 'subscription':
        navigation.navigate('Subscription');
        break;
      case 'donate':
        navigation.navigate('Donation');
        break;
      case 'marketplace':
        navigation.navigate('ContentMarketplace');
        break;
      case 'editProfile':
        Alert.alert('Feature Coming Soon', 'Profile editing will be available in the next update.');
        break;
      case 'privacy':
        Alert.alert('Feature Coming Soon', 'Privacy settings will be available in the next update.');
        break;
      case 'notifications':
        // Toggle to notification settings
        Alert.alert('Feature Coming Soon', 'Advanced notification settings will be available in the next update.');
        break;
      case 'contacts':
        Alert.alert('Feature Coming Soon', 'Emergency contacts management will be available in the next update.');
        break;
      case 'safetyPlan':
        Alert.alert('Feature Coming Soon', 'Safety plan builder will be available in the next update.');
        break;
      case 'evidence':
        navigation.navigate('EvidenceVault');
        break;
      case 'safeLocations':
        Alert.alert('Feature Coming Soon', 'Safe locations management will be available in the next update.');
        break;
      case 'help':
        Alert.alert('Feature Coming Soon', 'Help center will be available in the next update.');
        break;
      case 'feedback':
        Alert.alert('Feature Coming Soon', 'Feedback system will be available in the next update.');
        break;
      case 'about':
        Alert.alert(
          'About Nokaneng',
          'Nokaneng is dedicated to supporting survivors of gender-based violence through technology, providing safety tools, support resources, and a platform for healing.',
          [{ text: 'OK' }]
        );
        break;
      default:
        Alert.alert('Feature Coming Soon', 'This feature will be available in the next update.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.headerSection}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.profileHeader}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={40} color={COLORS.surface} />
              </View>
            </View>
            <Text style={styles.userName}>{user?.email || 'User'}</Text>
            <Text style={styles.userSubtitle}>Survivor, Fighter, Warrior</Text>
            
            <TouchableOpacity style={styles.editProfileButton}>
              <Ionicons name="create-outline" size={16} color={COLORS.primary} />
              <Text style={styles.editProfileText}>Edit Profile</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Quick Settings */}
        <View style={styles.quickSettings}>
          <Text style={styles.sectionTitle}>Quick Settings</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications" size={20} color={COLORS.accent} />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Push Notifications</Text>
                <Text style={styles.settingSubtitle}>Receive important alerts</Text>
              </View>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: COLORS.surfaceLight, true: `${COLORS.accent}40` }}
              thumbColor={notifications ? COLORS.accent : COLORS.textLight}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="location" size={20} color={COLORS.secondary} />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Location Sharing</Text>
                <Text style={styles.settingSubtitle}>Share with trusted contacts</Text>
              </View>
            </View>
            <Switch
              value={locationSharing}
              onValueChange={setLocationSharing}
              trackColor={{ false: COLORS.surfaceLight, true: `${COLORS.secondary}40` }}
              thumbColor={locationSharing ? COLORS.secondary : COLORS.textLight}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="finger-print" size={20} color={COLORS.primary} />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Biometric Lock</Text>
                <Text style={styles.settingSubtitle}>Secure app with fingerprint</Text>
              </View>
            </View>
            <Switch
              value={biometrics}
              onValueChange={setBiometrics}
              trackColor={{ false: COLORS.surfaceLight, true: `${COLORS.primary}40` }}
              thumbColor={biometrics ? COLORS.primary : COLORS.textLight}
            />
          </View>
        </View>

        {/* Profile Sections */}
        {profileSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionItems}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={styles.sectionItem}
                  onPress={() => handleSectionAction(item.action)}
                >
                  <View style={styles.itemLeft}>
                    <View style={styles.itemIcon}>
                      <Ionicons name={item.icon} size={20} color={COLORS.primary} />
                    </View>
                    <View style={styles.itemText}>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textLight} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>Nokaneng v1.0.0</Text>
          <Text style={styles.appDescription}>
            Empowering survivors through technology and community support
          </Text>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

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
    marginBottom: SPACING.xl,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: SPACING.xl * 2,
    paddingHorizontal: SPACING.lg,
  },
  avatarContainer: {
    marginBottom: SPACING.base,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${COLORS.surface}20`,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.surface,
  },
  userName: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.surface,
    marginBottom: 4,
  },
  userSubtitle: {
    fontSize: FONTS.base,
    color: COLORS.surface,
    opacity: 0.9,
    marginBottom: SPACING.lg,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.base,
    borderRadius: BORDER_RADIUS.xl,
  },
  editProfileText: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.primary,
    marginLeft: SPACING.xs,
  },
  quickSettings: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: SPACING.base,
    flex: 1,
  },
  settingTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  settingSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionItems: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    ...SHADOWS.sm,
  },
  sectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceLight,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
  },
  itemText: {
    flex: 1,
  },
  itemTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  itemSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  appInfo: {
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  appVersion: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  appDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: 4,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${COLORS.error}10`,
    marginHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    borderWidth: 1,
    borderColor: `${COLORS.error}20`,
  },
  logoutText: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.error,
    marginLeft: SPACING.sm,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});

export default ProfileScreen;
