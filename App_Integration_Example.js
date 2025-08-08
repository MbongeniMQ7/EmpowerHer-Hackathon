// Example integration for your existing Nokaneng App.js
// Add this to your App.js to integrate the AI Agent

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Your existing screens
import HomeScreen from './src/screens/HomeScreen';
import EmergencyContactsScreen from './src/screens/EmergencyContactsScreen';
import SafeSpacesScreen from './src/screens/SafeSpacesScreen';
import LegalResourcesScreen from './src/screens/LegalResourcesScreen';
import SupportGroupsScreen from './src/screens/SupportGroupsScreen';

// NEW: AI Agent screen
import AgentChatScreen from './src/screens/AgentChatScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Emergency') {
            iconName = focused ? 'call' : 'call-outline';
          } else if (route.name === 'Safe Places') {
            iconName = focused ? 'location' : 'location-outline';
          } else if (route.name === 'AI Support') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3498db',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Emergency" component={EmergencyContactsScreen} />
      <Tab.Screen name="Safe Places" component={SafeSpacesScreen} />
      <Tab.Screen 
        name="AI Support" 
        component={AgentChatScreen} 
        initialParams={{ userId: 'user123' }} // Replace with actual user ID
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="MainTabs" 
          component={MainTabs} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="AgentChat" 
          component={AgentChatScreen}
          options={{ 
            title: 'AI Support Agent',
            headerStyle: { backgroundColor: '#3498db' },
            headerTintColor: '#fff'
          }}
        />
        {/* Add other existing screens here */}
        <Stack.Screen name="LegalResources" component={LegalResourcesScreen} />
        <Stack.Screen name="SupportGroups" component={SupportGroupsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Example of how to trigger AI agent from anywhere in your app:
/*
import { useNavigation } from '@react-navigation/native';

const SomeOtherScreen = () => {
  const navigation = useNavigation();
  
  const handleAIHelp = () => {
    navigation.navigate('AgentChat', { userId: 'current-user-id' });
  };

  return (
    <TouchableOpacity onPress={handleAIHelp}>
      <Text>Get AI Help</Text>
    </TouchableOpacity>
  );
};
*/
