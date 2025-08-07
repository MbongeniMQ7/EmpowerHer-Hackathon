import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Vibration,
  Dimensions,
  BackHandler,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const { width, height } = Dimensions.get('window');

const EmergencySOSScreen = ({ navigation }) => {
  const [countdown, setCountdown] = useState(5);
  const [isActive, setIsActive] = useState(false);
  const [sosTriggered, setSosTriggered] = useState(false);
  
  const countdownRef = useRef(null);

  useEffect(() => {
    const backAction = () => {
      if (isActive) {
        cancelSOS();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [isActive]);

  useEffect(() => {
    if (isActive && countdown > 0) {
      countdownRef.current = setTimeout(() => {
        setCountdown(countdown - 1);
        Vibration.vibrate(200);
      }, 1000);
    } else if (isActive && countdown === 0) {
      triggerSOS();
    }

    return () => {
      if (countdownRef.current) {
        clearTimeout(countdownRef.current);
      }
    };
  }, [isActive, countdown]);

  const startSOS = async () => {
    try {
      setIsActive(true);
      setCountdown(3);
      Vibration.vibrate([0, 200, 100, 200]);
    } catch (error) {
      console.error('Error starting SOS:', error);
      Alert.alert('Error', 'Failed to initialize emergency features');
    }
  };

  const cancelSOS = () => {
    setIsActive(false);
    setCountdown(5);
    
    if (countdownRef.current) {
      clearTimeout(countdownRef.current);
    }
  };

  const triggerSOS = async () => {
    setSosTriggered(true);
    setIsActive(false);
    
    try {
      // Send emergency alerts
      await sendEmergencyAlerts();
      
      Vibration.vibrate([0, 500, 200, 500]);

      Alert.alert(
        'SOS Activated',
        'Emergency alerts sent. Stay calm.',
        [
          { 
            text: 'OK', 
            onPress: () => {} 
          },
          { 
            text: 'Stop SOS', 
            style: 'destructive',
            onPress: stopSOS 
          }
        ]
      );

    } catch (error) {
      console.error('Error triggering SOS:', error);
      Alert.alert('Error', 'Failed to send emergency alerts');
    }
  };

  const sendEmergencyAlerts = async () => {
    const message = `🚨 EMERGENCY: I need help immediately. Time: ${new Date().toLocaleString()}. This is an automated message from Nokaneng safety app.`;

    // Here you would integrate with SMS/calling APIs
    console.log('Emergency message:', message);
    
    // For now, just simulate sending
    return new Promise(resolve => setTimeout(resolve, 1000));
  };

  const stopSOS = () => {
    setSosTriggered(false);
    navigation.goBack();
  };

  const callPolice = () => {
    Alert.alert(
      'Call Police',
      'This will call emergency services (Police: 10111)',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => {
          // Integrate with calling functionality
          console.log('Calling police...');
        }}
      ]
    );
  };

  const callAmbulance = () => {
    Alert.alert(
      'Call Ambulance',
      'This will call emergency medical services (Ambulance: 10177)',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => {
          // Integrate with calling functionality
          console.log('Calling ambulance...');
        }}
      ]
    );
  };

  if (sosTriggered) {
    return (
      <SafeAreaView style={[styles.container, styles.emergencyActive]}>
        <LinearGradient
          colors={[COLORS.emergency, '#FF6B6B']}
          style={styles.emergencyGradient}
        >
          <View style={styles.emergencyContent}>
            <View style={styles.emergencyIcon}>
              <Ionicons name="warning" size={80} color={COLORS.surface} />
            </View>
            
            <Text style={styles.emergencyTitle}>SOS ACTIVATED</Text>
            <Text style={styles.emergencySubtitle}>
              Emergency alerts sent • Recording in progress
            </Text>

            <View style={styles.emergencyActions}>
              <TouchableOpacity style={styles.emergencyButton} onPress={callPolice}>
                <Ionicons name="call" size={24} color={COLORS.surface} />
                <Text style={styles.emergencyButtonText}>Call Police</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.emergencyButton} onPress={callAmbulance}>
                <Ionicons name="medical" size={24} color={COLORS.surface} />
                <Text style={styles.emergencyButtonText}>Call Ambulance</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.stopSosButton} onPress={stopSOS}>
              <Text style={styles.stopSosText}>Stop SOS</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          disabled={isActive}
        >
          <Ionicons name="arrow-back" size={24} color={isActive ? COLORS.textLight : COLORS.text} />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Emergency SOS</Text>
        
        <View style={styles.headerRight} />
      </View>

      <View style={styles.content}>
        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Ionicons name="information-circle-outline" size={24} color={COLORS.primary} />
          <Text style={styles.instructionsText}>
            Press and hold the SOS button for 3 seconds to activate emergency mode
          </Text>
        </View>

        {/* SOS Button */}
        <View style={styles.sosContainer}>
          {isActive && (
            <View style={styles.countdownContainer}>
              <Text style={styles.countdownText}>Activating in</Text>
              <Text style={styles.countdownNumber}>{countdown}</Text>
              <Text style={styles.countdownCancel}>Release to cancel</Text>
            </View>
          )}
          
          <View 
            style={styles.sosButtonContainer}
          >
            <TouchableOpacity
              style={[
                styles.sosButton,
                isActive && styles.sosButtonActive
              ]}
              onPressIn={startSOS}
              onPressOut={cancelSOS}
              disabled={sosTriggered}
            >
              <LinearGradient
                colors={isActive 
                  ? [COLORS.emergency, '#FF6B6B'] 
                  : [COLORS.emergency, COLORS.emergency]
                }
                style={styles.sosButtonGradient}
              >
                <Ionicons 
                  name="warning" 
                  size={80} 
                  color={COLORS.surface} 
                />
                <Text style={styles.sosButtonText}>SOS</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>
          
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionButton} onPress={callPolice}>
              <Ionicons name="shield-checkmark" size={24} color={COLORS.primary} />
              <Text style={styles.actionText}>Police</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton} onPress={callAmbulance}>
              <Ionicons name="medical" size={24} color={COLORS.error} />
              <Text style={styles.actionText}>Ambulance</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('SupportMap')}
            >
              <Ionicons name="location" size={24} color={COLORS.safe} />
              <Text style={styles.actionText}>Safe Places</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={styles.contactsSection}>
          <Text style={styles.contactsTitle}>Emergency Contacts</Text>
          <View style={styles.noContacts}>
            <Ionicons name="person-add-outline" size={32} color={COLORS.textLight} />
            <Text style={styles.noContactsText}>No emergency contacts added</Text>
            <TouchableOpacity style={styles.addContactButton}>
              <Text style={styles.addContactText}>Add Emergency Contact</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  emergencyActive: {
    backgroundColor: COLORS.emergency,
  },
  emergencyGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
  },
  headerTitle: {
    flex: 1,
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  instructionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.xl,
    ...SHADOWS.sm,
  },
  instructionsText: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  sosContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    height: 300,
  },
  countdownContainer: {
    position: 'absolute',
    top: 20,
    alignItems: 'center',
    zIndex: 1,
  },
  countdownText: {
    fontSize: FONTS.base,
    color: COLORS.error,
    fontWeight: '600',
  },
  countdownNumber: {
    fontSize: FONTS['4xl'],
    color: COLORS.error,
    fontWeight: 'bold',
    marginVertical: SPACING.xs,
  },
  countdownCancel: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  sosButtonContainer: {
    borderRadius: 120,
    ...SHADOWS.xl,
  },
  sosButton: {
    width: 240,
    height: 240,
    borderRadius: 120,
  },
  sosButtonActive: {
    // Additional styles for active state
  },
  sosButtonGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 120,
  },
  sosButtonText: {
    color: COLORS.surface,
    fontSize: FONTS['2xl'],
    fontWeight: 'bold',
    marginTop: SPACING.sm,
  },
  quickActions: {
    marginBottom: SPACING.xl,
  },
  quickActionsTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.base,
    marginHorizontal: SPACING.xs,
    ...SHADOWS.sm,
  },
  actionText: {
    fontSize: FONTS.sm,
    color: COLORS.text,
    fontWeight: '500',
    marginTop: SPACING.xs,
  },
  contactsSection: {
    flex: 1,
  },
  contactsTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  contactInfo: {
    flex: 1,
    marginLeft: SPACING.base,
  },
  contactName: {
    fontSize: FONTS.base,
    fontWeight: '500',
    color: COLORS.text,
  },
  contactPhone: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  callButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noContacts: {
    alignItems: 'center',
    padding: SPACING.xl,
  },
  noContactsText: {
    fontSize: FONTS.base,
    color: COLORS.textLight,
    marginTop: SPACING.base,
    marginBottom: SPACING.lg,
  },
  addContactButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
  },
  addContactText: {
    color: COLORS.surface,
    fontSize: FONTS.sm,
    fontWeight: '600',
  },
  // Emergency Active Styles
  emergencyContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  emergencyIcon: {
    marginBottom: SPACING.xl,
  },
  emergencyTitle: {
    fontSize: FONTS['4xl'],
    fontWeight: 'bold',
    color: COLORS.surface,
    textAlign: 'center',
    marginBottom: SPACING.base,
  },
  emergencySubtitle: {
    fontSize: FONTS.base,
    color: COLORS.surface,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: SPACING.xl,
  },
  emergencyActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: SPACING.xl,
  },
  emergencyButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    alignItems: 'center',
    minWidth: 120,
  },
  emergencyButtonText: {
    color: COLORS.surface,
    fontSize: FONTS.sm,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  stopSosButton: {
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
  },
  stopSosText: {
    color: COLORS.emergency,
    fontSize: FONTS.base,
    fontWeight: '600',
  },
});

export default EmergencySOSScreen;
