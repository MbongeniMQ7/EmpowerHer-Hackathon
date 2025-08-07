import React from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Import useAuth safely
let useAuth;
try {
  useAuth = require('../context/AuthContext').useAuth;
} catch (error) {
  console.warn('AuthContext not available');
  useAuth = () => ({ isAuthenticated: false, isLoading: false, disguiseMode: false });
}

// Simple placeholder component for testing
const PlaceholderScreen = ({ screenName }) => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>{screenName}</Text>
    <Text style={styles.placeholderSubtitle}>Screen is working!</Text>
  </View>
);

// Test component to verify React component structure
const TestScreen = ({ navigation }) => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderTitle}>Test Screen</Text>
    <Text style={styles.placeholderSubtitle}>Navigation is working!</Text>
  </View>
);

// Import components one by one for testing
let WelcomeScreen, LoginScreen, SignUpScreen, ForgotPasswordScreen;
let HomeScreen, JournalScreen, SafetyScreen, SupportScreen, ProfileScreen;

console.log('=== COMPONENT IMPORT TESTING ===');

// Auth screens
try {
  WelcomeScreen = require('../screens/auth/WelcomeScreen').default;
  console.log('✅ WelcomeScreen imported successfully:', typeof WelcomeScreen);
} catch (e) { 
  console.log('❌ WelcomeScreen failed:', e.message); 
  WelcomeScreen = () => <PlaceholderScreen screenName="Welcome (Fallback)" />;
}

try {
  LoginScreen = require('../screens/auth/LoginScreen').default;
  console.log('✅ LoginScreen imported successfully:', typeof LoginScreen);
} catch (e) { 
  console.log('❌ LoginScreen failed:', e.message); 
  LoginScreen = () => <PlaceholderScreen screenName="Login (Fallback)" />;
}

try {
  SignUpScreen = require('../screens/auth/SignUpScreen').default;
  console.log('✅ SignUpScreen imported successfully:', typeof SignUpScreen);
} catch (e) { 
  console.log('❌ SignUpScreen failed:', e.message); 
  SignUpScreen = () => <PlaceholderScreen screenName="SignUp (Fallback)" />;
}

try {
  ForgotPasswordScreen = require('../screens/auth/ForgotPasswordScreen').default;
  console.log('✅ ForgotPasswordScreen imported successfully:', typeof ForgotPasswordScreen);
} catch (e) { 
  console.log('❌ ForgotPasswordScreen failed:', e.message); 
  ForgotPasswordScreen = () => <PlaceholderScreen screenName="ForgotPassword (Fallback)" />;
}

// Main screens - testing one by one
try {
  HomeScreen = require('../screens/main/HomeScreen').default;
  console.log('✅ HomeScreen imported successfully:', typeof HomeScreen, HomeScreen?.$$typeof ? 'has $$typeof' : 'no $$typeof');
  console.log('HomeScreen validation:', HomeScreen && (typeof HomeScreen === 'function' || HomeScreen.$$typeof));
} catch (e) { 
  console.log('❌ HomeScreen failed:', e.message); 
  HomeScreen = () => <PlaceholderScreen screenName="Home (Fallback)" />;
}

try {
  JournalScreen = require('../screens/main/JournalScreen').default;
  console.log('✅ JournalScreen imported successfully:', typeof JournalScreen, JournalScreen?.$$typeof ? 'has $$typeof' : 'no $$typeof');
  console.log('JournalScreen validation:', JournalScreen && (typeof JournalScreen === 'function' || JournalScreen.$$typeof));
} catch (e) { 
  console.log('❌ JournalScreen failed:', e.message); 
  JournalScreen = () => <PlaceholderScreen screenName="Journal (Fallback)" />;
}

try {
  SafetyScreen = require('../screens/main/SafetyScreen').default;
  console.log('✅ SafetyScreen imported successfully:', typeof SafetyScreen, SafetyScreen?.$$typeof ? 'has $$typeof' : 'no $$typeof');
  console.log('SafetyScreen validation:', SafetyScreen && (typeof SafetyScreen === 'function' || SafetyScreen.$$typeof));
} catch (e) { 
  console.log('❌ SafetyScreen failed:', e.message); 
  SafetyScreen = () => <PlaceholderScreen screenName="Safety (Fallback)" />;
}

try {
  SupportScreen = require('../screens/main/SupportScreen').default;
  console.log('✅ SupportScreen imported successfully:', typeof SupportScreen, SupportScreen?.$$typeof ? 'has $$typeof' : 'no $$typeof');
  console.log('SupportScreen validation:', SupportScreen && (typeof SupportScreen === 'function' || SupportScreen.$$typeof));
} catch (e) { 
  console.log('❌ SupportScreen failed:', e.message); 
  SupportScreen = () => <PlaceholderScreen screenName="Support (Fallback)" />;
}

try {
  ProfileScreen = require('../screens/main/ProfileScreen').default;
  console.log('✅ ProfileScreen imported successfully:', typeof ProfileScreen, ProfileScreen?.$$typeof ? 'has $$typeof' : 'no $$typeof');
  console.log('ProfileScreen validation:', ProfileScreen && (typeof ProfileScreen === 'function' || ProfileScreen.$$typeof));
} catch (e) { 
  console.log('❌ ProfileScreen failed:', e.message); 
  ProfileScreen = () => <PlaceholderScreen screenName="Profile (Fallback)" />;
}

console.log('=== END COMPONENT IMPORT TESTING ===');

// Auth Stack
const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="SignUp" component={SignUpScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

// Main Tab Navigator - Start with just one screen and add gradually
const MainTabNavigator = () => {
  console.log('=== RENDERING MAIN TAB NAVIGATOR ===');
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Home': iconName = focused ? 'home' : 'home-outline'; break;
            case 'Journal': iconName = focused ? 'journal' : 'journal-outline'; break;
            case 'Safety': iconName = focused ? 'shield' : 'shield-outline'; break;
            case 'Support': iconName = focused ? 'people' : 'people-outline'; break;
            case 'Profile': iconName = focused ? 'person' : 'person-outline'; break;
            default: iconName = 'ellipse-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6B46C1',
        tabBarInactiveTintColor: '#9CA3AF',
        headerShown: false,
      })}
    >
      {/* Start with only HomeScreen to test */}
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Journal" component={JournalScreen} />
      <Tab.Screen name="Safety" component={SafetyScreen} />
      <Tab.Screen name="Support" component={SupportScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Main Stack
const MainStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
  </Stack.Navigator>
);

const AppNavigatorDebug = () => {
  const { isAuthenticated, isLoading, disguiseMode } = useAuth();
  
  console.log('=== APP NAVIGATOR DEBUG ===');
  console.log('Auth state:', { isAuthenticated, isLoading, disguiseMode });

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6B46C1" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  console.log('Rendering navigator, isAuthenticated:', isAuthenticated);

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <>
          {console.log('About to render MainStack...')}
          <MainStack />
        </>
      ) : (
        <>
          {console.log('About to render AuthStack...')}
          <AuthStack />
        </>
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
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  placeholderSubtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
  },
});

export default AppNavigatorDebug;
