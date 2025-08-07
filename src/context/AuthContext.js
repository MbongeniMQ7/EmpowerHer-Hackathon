import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

const initialState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
  disguiseMode: false,
  biometricEnabled: false,
  emergencyContacts: [],
  settings: {
    emergencyKeyword: 'Zola',
    autoRecording: true,
    locationSharing: true,
    dataBackup: true
  }
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false
      };
    case 'TOGGLE_DISGUISE_MODE':
      return { ...state, disguiseMode: !state.disguiseMode };
    case 'SET_BIOMETRIC':
      return { ...state, biometricEnabled: action.payload };
    case 'SET_EMERGENCY_CONTACTS':
      return { ...state, emergencyContacts: action.payload };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch({ type: 'SET_USER', payload: user });
      loadUserSettings();
    });

    return unsubscribe;
  }, []);

  const loadUserSettings = async () => {
    try {
      const settings = await AsyncStorage.getItem('userSettings');
      const emergencyContacts = await AsyncStorage.getItem('emergencyContacts');
      const biometricEnabled = await AsyncStorage.getItem('biometricEnabled');
      
      if (settings) {
        dispatch({ type: 'UPDATE_SETTINGS', payload: JSON.parse(settings) });
      }
      if (emergencyContacts) {
        dispatch({ type: 'SET_EMERGENCY_CONTACTS', payload: JSON.parse(emergencyContacts) });
      }
      if (biometricEnabled) {
        dispatch({ type: 'SET_BIOMETRIC', payload: JSON.parse(biometricEnabled) });
      }
    } catch (error) {
      console.error('Error loading user settings:', error);
    }
  };

  const saveUserSettings = async (newSettings) => {
    try {
      await AsyncStorage.setItem('userSettings', JSON.stringify(newSettings));
      dispatch({ type: 'UPDATE_SETTINGS', payload: newSettings });
    } catch (error) {
      console.error('Error saving user settings:', error);
    }
  };

  const saveEmergencyContacts = async (contacts) => {
    try {
      await AsyncStorage.setItem('emergencyContacts', JSON.stringify(contacts));
      dispatch({ type: 'SET_EMERGENCY_CONTACTS', payload: contacts });
    } catch (error) {
      console.error('Error saving emergency contacts:', error);
    }
  };

  const value = {
    ...state,
    dispatch,
    saveUserSettings,
    saveEmergencyContacts
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Export the context itself for direct useContext usage
export { AuthContext };
