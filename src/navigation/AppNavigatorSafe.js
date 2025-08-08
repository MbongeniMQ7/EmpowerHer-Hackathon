import React from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Fallback component for when imports fail
const FallbackComponent = ({ screenName }) => (
  <View style={styles.fallbackContainer}>
    <Text style={styles.fallbackTitle}>{screenName}</Text>
    <Text style={styles.fallbackSubtitle}>Loading...</Text>
    <ActivityIndicator size="large" color="#6B46C1" style={{ marginTop: 20 }} />
  </View>
);

// Safe component wrapper that validates React components
const createSafeComponent = (importFn, fallbackName) => {
  try {
    const Component = importFn();
    
    // Validate the component
    if (Component && (typeof Component === 'function' || (Component.$$typeof && typeof Component === 'object'))) {
      return Component;
    } else {
      console.warn(`Invalid component structure for ${fallbackName}:`, typeof Component);
      return () => <FallbackComponent screenName={`${fallbackName} (Invalid)`} />;
    }
  } catch (error) {
    console.warn(`Failed to import ${fallbackName}:`, error.message);
    return () => <FallbackComponent screenName={`${fallbackName} (Error)`} />;
  }
};

// Import and validate all components
const WelcomeScreen = createSafeComponent(
  () => require('../screens/auth/WelcomeScreen').default,
  'Welcome Screen'
);

const LoginScreen = createSafeComponent(
  () => require('../screens/auth/LoginScreen').default,
  'Login Screen'
);

const SignUpScreen = createSafeComponent(
  () => require('../screens/auth/SignUpScreen').default,
  'Sign Up Screen'
);

const ForgotPasswordScreen = createSafeComponent(
  () => require('../screens/auth/ForgotPasswordScreen').default,
  'Forgot Password Screen'
);

const HomeScreen = createSafeComponent(
  () => require('../screens/main/HomeScreen').default,
  'Home Screen'
);

const JournalScreen = createSafeComponent(
  () => require('../screens/main/JournalScreen').default,
  'Journal Screen'
);

const SafetyScreen = createSafeComponent(
  () => require('../screens/main/SafetyScreen').default,
  'Safety Screen'
);

const SupportScreen = createSafeComponent(
  () => require('../screens/main/SupportScreen').default,
  'Support Screen'
);

const ProfileScreen = createSafeComponent(
  () => require('../screens/main/ProfileScreen').default,
  'Profile Screen'
);

// Feature screens
const EmergencySOSScreen = createSafeComponent(
  () => require('../screens/features/EmergencySOSScreen').default,
  'Emergency SOS Screen'
);

const EvidenceVaultScreen = createSafeComponent(
  () => require('../screens/features/EvidenceVaultScreen').default,
  'Evidence Vault Screen'
);

const SafetyCheckinScreen = createSafeComponent(
  () => require('../screens/features/SafetyCheckinScreen').default,
  'Safety Checkin Screen'
);

const SupportMapScreen = createSafeComponent(
  () => require('../screens/features/SupportMapScreen').default,
  'Support Map Screen'
);

// Monetization & Premium screens
const SubscriptionScreen = createSafeComponent(
  () => require('../screens/monetization/SubscriptionScreen').default,
  'Subscription Screen'
);

const PremiumFeaturesScreen = createSafeComponent(
  () => require('../screens/premium/PremiumFeaturesScreen').default,
  'Premium Features Screen'
);

const TherapySessionsScreen = createSafeComponent(
  () => require('../screens/premium/TherapySessionsScreen').default,
  'Therapy Sessions Screen'
);

const AICoachingScreen = createSafeComponent(
  () => require('../screens/premium/AICoachingScreen').default,
  'AI Coaching Screen'
);

const ContentMarketplaceScreen = createSafeComponent(
  () => require('../screens/monetization/ContentMarketplaceScreen').default,
  'Content Marketplace Screen'
);

const DonationScreen = createSafeComponent(
  () => require('../screens/monetization/DonationScreen').default,
  'Donation Screen'
);

const AnalyticsDashboardScreen = createSafeComponent(
  () => require('../screens/premium/AnalyticsDashboardScreen').default,
  'Analytics Dashboard Screen'
);

// NEW: AI Agent Support Screen (Simple version for testing)
const AgentChatScreen = createSafeComponent(
  () => require('../screens/AgentChatScreen_Simple').default,
  'AI Support Agent Screen'
);

// Auth Stack Navigator
const AuthStack = () => (
  <Stack.Navigator 
    screenOptions={{ 
      headerShown: false,
      cardStyle: { backgroundColor: '#F8FAFC' }
    }}
  >
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="SignUp" component={SignUpScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        switch (route.name) {
          case 'Home':
            iconName = focused ? 'home' : 'home-outline';
            break;
          case 'Journal':
            iconName = focused ? 'journal' : 'journal-outline';
            break;
          case 'Safety':
            iconName = focused ? 'shield' : 'shield-outline';
            break;
          case 'Support':
            iconName = focused ? 'people' : 'people-outline';
            break;
          case 'Profile':
            iconName = focused ? 'person' : 'person-outline';
            break;
          default:
            iconName = 'ellipse-outline';
        }
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#6B46C1',
      tabBarInactiveTintColor: '#9CA3AF',
      tabBarStyle: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        height: 60,
        paddingBottom: 8,
      },
      headerShown: false,
    })}
  >
    <Tab.Screen 
      name="Home" 
      component={HomeScreen}
      options={{ tabBarLabel: 'Home' }}
    />
    <Tab.Screen 
      name="Journal" 
      component={JournalScreen}
      options={{ tabBarLabel: 'Journal' }}
    />
    <Tab.Screen 
      name="Safety" 
      component={SafetyScreen}
      options={{ tabBarLabel: 'Safety' }}
    />
    <Tab.Screen 
      name="Support" 
      component={SupportScreen}
      options={{ tabBarLabel: 'Support' }}
    />
    <Tab.Screen 
      name="Profile" 
      component={ProfileScreen}
      options={{ tabBarLabel: 'Profile' }}
    />
  </Tab.Navigator>
);

// Main Stack Navigator (includes tab navigator and feature screens)
const MainStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    
    {/* NEW: AI Support Agent */}
    <Stack.Screen 
      name="AgentChat" 
      component={AgentChatScreen}
      options={{ 
        headerShown: true,
        title: 'AI Support Agent',
        headerStyle: { backgroundColor: '#3498db' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' }
      }}
    />
    
    <Stack.Screen name="EmergencySOS" component={EmergencySOSScreen} />
    <Stack.Screen name="EvidenceVault" component={EvidenceVaultScreen} />
    <Stack.Screen name="SafetyCheckin" component={SafetyCheckinScreen} />
    <Stack.Screen name="SupportMap" component={SupportMapScreen} />
    
    {/* Monetization & Premium Screens */}
    <Stack.Screen name="Subscription" component={SubscriptionScreen} />
    <Stack.Screen name="PremiumFeatures" component={PremiumFeaturesScreen} />
    <Stack.Screen name="TherapySessions" component={TherapySessionsScreen} />
    <Stack.Screen name="AICoaching" component={AICoachingScreen} />
    <Stack.Screen name="ContentMarketplace" component={ContentMarketplaceScreen} />
    <Stack.Screen name="Donation" component={DonationScreen} />
    <Stack.Screen name="AnalyticsDashboard" component={AnalyticsDashboardScreen} />
  </Stack.Navigator>
);

// Main App Navigator
const AppNavigatorSafe = () => {
  const { isAuthenticated, isLoading, disguiseMode } = useAuth();

  console.log('AppNavigator - Auth State:', { isAuthenticated, isLoading, disguiseMode });

  // Loading state
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6B46C1" />
        <Text style={styles.loadingText}>Loading Nokaneng...</Text>
      </View>
    );
  }

  // Main navigation
  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <MainStack />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748B',
    fontWeight: '500',
  },
  fallbackContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  fallbackTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  fallbackSubtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 16,
  },
});

export default AppNavigatorSafe;
