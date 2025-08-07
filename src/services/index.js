import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import { Alert } from 'react-native';

export class EmergencyService {
  static async requestPermissions() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting permissions:', error);
      return false;
    }
  }

  static async getCurrentLocation() {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        throw new Error('Location permission not granted');
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        timestamp: location.timestamp,
      };
    } catch (error) {
      console.error('Error getting location:', error);
      throw error;
    }
  }

  static async triggerSOS(emergencyContacts, location) {
    try {
      // Trigger haptic feedback
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      
      // Here you would implement the actual SOS functionality:
      // 1. Send SMS to emergency contacts
      // 2. Share location
      // 3. Start recording
      // 4. Alert authorities if configured
      
      const sosData = {
        timestamp: new Date().toISOString(),
        location: location,
        contacts: emergencyContacts,
        type: 'SOS_TRIGGERED'
      };

      console.log('SOS Triggered:', sosData);
      
      return {
        success: true,
        data: sosData
      };
    } catch (error) {
      console.error('Error triggering SOS:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  static generateEmergencyMessage(location) {
    const coords = location ? `${location.latitude}, ${location.longitude}` : 'unknown';
    return `🆘 EMERGENCY ALERT from Nokaneng App 🆘\n\nI need immediate help! My current location is: ${coords}\n\nThis is an automated message from the Nokaneng safety app.\n\nPlease contact me or emergency services if you receive this message.\n\nTime: ${new Date().toLocaleString()}`;
  }
}

export class AudioService {
  static async requestAudioPermissions() {
    try {
      // For now, return a promise that resolves to false
      // In a future update, we can implement proper audio permissions
      console.log('Audio permissions - feature coming soon');
      return false;
    } catch (error) {
      console.error('Error requesting audio permissions:', error);
      return false;
    }
  }

  static async startRecording() {
    try {
      // Placeholder for audio recording functionality
      // This will be implemented in a future update with expo-audio
      throw new Error('Audio recording feature coming soon');
    } catch (error) {
      console.error('Error starting recording:', error);
      throw error;
    }
  }
}

export class SecurityService {
  static encryptData(data) {
    // In a real app, you would use proper encryption
    // For now, we'll just base64 encode as a placeholder
    return Buffer.from(JSON.stringify(data)).toString('base64');
  }

  static decryptData(encryptedData) {
    try {
      const decoded = Buffer.from(encryptedData, 'base64').toString('utf-8');
      return JSON.parse(decoded);
    } catch (error) {
      console.error('Error decrypting data:', error);
      return null;
    }
  }

  static generateSecureId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

export class NotificationService {
  static async showAlert(title, message, buttons = []) {
    return new Promise((resolve) => {
      Alert.alert(
        title,
        message,
        buttons.length > 0 ? buttons : [
          {
            text: 'OK',
            onPress: () => resolve('ok')
          }
        ]
      );
    });
  }

  static async showConfirmation(title, message) {
    return new Promise((resolve) => {
      Alert.alert(
        title,
        message,
        [
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => resolve(false)
          },
          {
            text: 'Confirm',
            onPress: () => resolve(true)
          }
        ]
      );
    });
  }
}
