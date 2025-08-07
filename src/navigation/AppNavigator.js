import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../constants/theme';

// Safe auth context import with fallback
let useAuthSafe;
try {
  const { useAuth } = require('../context/AuthContext');
  useAuthSafe = useAuth;
} catch (error) {
  // Fallback if AuthContext has issues
  useAuthSafe = () => ({
    isAuthenticated: false,
    isLoading: false,
    disguiseMode: false
  });
}

// Auth Screens - properly imported
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Main Screens - properly imported
import HomeScreen from '../screens/main/HomeScreen';
import JournalScreen from '../screens/main/JournalScreen';
import SafetyScreen from '../screens/main/SafetyScreen';
import SupportScreen from '../screens/main/SupportScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

// Simple VoiceJournalScreen component
const VoiceJournalScreen = ({ navigation }) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5', padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' }}>Voice Journal</Text>
      <Text style={{ fontSize: 14, color: '#666', textAlign: 'center' }}>Feature coming soon</Text>
      <View style={{ marginTop: 20, padding: 10, backgroundColor: '#e0e0e0', borderRadius: 8 }}>
        <Text style={{ fontSize: 12, color: '#555', textAlign: 'center' }}>This feature will allow you to record voice entries</Text>
      </View>
    </View>
  );
};

// Feature Screens - safely imported with fallbacks
let EmergencySOSScreen;
let EvidenceVaultScreen;
let SafetyCheckinScreen;
let SupportMapScreen;

try {
  EmergencySOSScreen = require('../screens/features/EmergencySOSScreen').default;
} catch (error) {
  EmergencySOSScreen = ({ navigation }) => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20}}>
      <Text style={{fontSize: 20, fontWeight: 'bold', color: '#dc3545', marginBottom: 10}}>🚨 Emergency SOS</Text>
      <Text style={{fontSize: 14, color: '#666', textAlign: 'center'}}>Emergency assistance feature</Text>
    </View>
  );
}

try {
  EvidenceVaultScreen = require('../screens/features/EvidenceVaultScreen').default;
} catch (error) {
  EvidenceVaultScreen = ({ navigation }) => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20}}>
      <Text style={{fontSize: 20, fontWeight: 'bold', color: '#6f42c1', marginBottom: 10}}>📁 Evidence Vault</Text>
      <Text style={{fontSize: 14, color: '#666', textAlign: 'center'}}>Secure document storage</Text>
    </View>
  );
}

try {
  SafetyCheckinScreen = require('../screens/features/SafetyCheckinScreen').default;
} catch (error) {
  SafetyCheckinScreen = ({ navigation }) => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20}}>
      <Text style={{fontSize: 20, fontWeight: 'bold', color: '#28a745', marginBottom: 10}}>✓ Safety Check-in</Text>
      <Text style={{fontSize: 14, color: '#666', textAlign: 'center'}}>Regular safety status updates</Text>
    </View>
  );
}

try {
  SupportMapScreen = require('../screens/features/SupportMapScreen').default;
} catch (error) {
  SupportMapScreen = ({ navigation }) => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20}}>
      <Text style={{fontSize: 20, fontWeight: 'bold', color: '#fd7e14', marginBottom: 10}}>🗺️ Support Map</Text>
      <Text style={{fontSize: 14, color: '#666', textAlign: 'center'}}>Find nearby support services</Text>
    </View>
  );
}



const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Custom Tab Bar Icon Component
const TabIcon = ({ name, color, size, focused }) => (
  <View style={[styles.tabIcon, focused && styles.tabIconFocused]}>
    <Ionicons name={name} size={size} color={color} />
  </View>
);

// Main Tab Navigator
const MainTabNavigator = () => {
  let disguiseMode = false;
  
  try {
    const authData = useAuthSafe();
    disguiseMode = authData?.disguiseMode || false;
  } catch (error) {
    console.log('Auth context error, using fallback values');
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          disguiseMode && styles.disguiseTabBar
        ],
        tabBarActiveTintColor: disguiseMode ? COLORS.disguise?.accent || COLORS.primary : COLORS.primary,
        tabBarInactiveTintColor: disguiseMode ? COLORS.disguise?.text || COLORS.textSecondary : COLORS.textSecondary,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = disguiseMode ? 'calculator' : (focused ? 'home' : 'home-outline');
          } else if (route.name === 'Journal') {
            iconName = disguiseMode ? 'document' : (focused ? 'book' : 'book-outline');
          } else if (route.name === 'Safety') {
            iconName = disguiseMode ? 'settings' : (focused ? 'shield-checkmark' : 'shield-checkmark-outline');
          } else if (route.name === 'Support') {
            iconName = disguiseMode ? 'information-circle' : (focused ? 'heart' : 'heart-outline');
          } else if (route.name === 'Profile') {
            iconName = disguiseMode ? 'person-circle' : (focused ? 'person' : 'person-outline');
          }

          return (
            <TabIcon 
              name={iconName} 
              color={color} 
              size={size} 
              focused={focused} 
            />
          );
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarLabel: disguiseMode ? 'Calculator' : 'Home'
        }}
      />
      <Tab.Screen 
        name="Journal" 
        component={JournalScreen} 
        options={{
          tabBarLabel: disguiseMode ? 'Notes' : 'Journal'
        }}
      />
      <Tab.Screen 
        name="Safety" 
        component={SafetyScreen} 
        options={{
          tabBarLabel: disguiseMode ? 'Tools' : 'Safety'
        }}
      />
      <Tab.Screen 
        name="Support" 
        component={SupportScreen} 
        options={{
          tabBarLabel: disguiseMode ? 'Help' : 'Support'
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{
          tabBarLabel: disguiseMode ? 'Settings' : 'Profile'
        }}
      />
    </Tab.Navigator>
  );
};

// Auth Stack Navigator
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="SignUp" component={SignUpScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

// Main Stack Navigator
const MainStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    <Stack.Screen name="EmergencySOS" component={EmergencySOSScreen} />
    <Stack.Screen name="VoiceJournal" component={VoiceJournalScreen} />
    <Stack.Screen name="EvidenceVault" component={EvidenceVaultScreen} />
    <Stack.Screen name="SafetyCheckin" component={SafetyCheckinScreen} />
    <Stack.Screen name="SupportMap" component={SupportMapScreen} />
  </Stack.Navigator>
);

// Root Navigator
const AppNavigator = () => {
  let isAuthenticated = false;
  let isLoading = false;
  
  try {
    const authData = useAuthSafe();
    isAuthenticated = authData?.isAuthenticated || false;
    isLoading = authData?.isLoading || false;
  } catch (error) {
    console.log('Auth context error in root navigator, using fallback values');
    isAuthenticated = false;
    isLoading = false;
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={{fontSize: 16, color: COLORS.textSecondary || '#666'}}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.surface || '#ffffff',
    borderTopWidth: 1,
    borderTopColor: COLORS.border || '#e0e0e0',
    paddingBottom: SPACING.sm || 8,
    paddingTop: SPACING.sm || 8,
    height: 70,
  },
  disguiseTabBar: {
    backgroundColor: COLORS.disguise?.surface || '#f5f5f5',
    borderTopColor: COLORS.disguise?.button || '#d0d0d0',
  },
  tabBarLabel: {
    fontSize: FONTS.xs || 12,
    fontWeight: '500',
    marginTop: 2,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabIconFocused: {
    transform: [{ scale: 1.1 }],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background || '#f8f9fa',
  },
});

export default AppNavigator;
