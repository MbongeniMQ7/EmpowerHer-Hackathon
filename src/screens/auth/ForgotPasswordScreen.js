import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setEmailSent(true);
      Alert.alert(
        'Reset Email Sent',
        'Please check your email for password reset instructions. Check your spam folder if you don\'t see it in your inbox.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      let errorMessage = 'Failed to send reset email. Please try again.';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email address.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid email address.';
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Icon */}
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={[COLORS.secondary, COLORS.secondaryLight]}
              style={styles.iconGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="key-outline" size={40} color={COLORS.surface} />
            </LinearGradient>
          </View>

          {/* Title and Description */}
          <Text style={styles.title}>Reset Your Password</Text>
          <Text style={styles.description}>
            Don't worry, it happens to the best of us. Enter your email address and we'll send you a link to reset your password.
          </Text>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Email Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={COLORS.textSecondary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter your email address"
                  placeholderTextColor={COLORS.textLight}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  editable={!emailSent}
                />
              </View>
            </View>

            {/* Reset Button */}
            <TouchableOpacity
              onPress={handleResetPassword}
              disabled={loading || emailSent}
              style={[
                styles.resetButton, 
                (loading || emailSent) && styles.disabledButton
              ]}
            >
              <LinearGradient
                colors={(loading || emailSent) 
                  ? [COLORS.textLight, COLORS.textLight] 
                  : [COLORS.secondary, COLORS.secondaryLight]
                }
                style={styles.resetButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.resetButtonText}>
                  {loading 
                    ? 'Sending...' 
                    : emailSent 
                      ? 'Email Sent ✓' 
                      : 'Send Reset Email'
                  }
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Success Message */}
            {emailSent && (
              <View style={styles.successMessage}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                <Text style={styles.successText}>
                  Reset email sent to {email}
                </Text>
              </View>
            )}

            {/* Back to Login */}
            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}
              style={styles.backToLogin}
            >
              <Ionicons name="arrow-back-outline" size={16} color={COLORS.primary} />
              <Text style={styles.backToLoginText}>Back to Sign In</Text>
            </TouchableOpacity>
          </View>

          {/* Additional Help */}
          <View style={styles.helpSection}>
            <Text style={styles.helpTitle}>Still need help?</Text>
            <Text style={styles.helpText}>
              If you're unable to access your email or continue having issues, please contact our support team. We're here to help you regain access to your safe space.
            </Text>
            
            <TouchableOpacity style={styles.contactSupport}>
              <Ionicons name="help-circle-outline" size={16} color={COLORS.accent} />
              <Text style={styles.contactSupportText}>Contact Support</Text>
            </TouchableOpacity>
          </View>

          {/* Emergency Access */}
          <View style={styles.emergencySection}>
            <View style={styles.emergencyHeader}>
              <Ionicons name="warning-outline" size={16} color={COLORS.error} />
              <Text style={styles.emergencyTitle}>In Emergency?</Text>
            </View>
            <Text style={styles.emergencyText}>
              If you need immediate help and can't access your account, you can still use our emergency features.
            </Text>
            <TouchableOpacity style={styles.emergencyButton}>
              <Text style={styles.emergencyButtonText}>Emergency Access</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.base,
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
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.lg,
  },
  title: {
    fontSize: FONTS['2xl'],
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.base,
  },
  description: {
    fontSize: FONTS.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  formContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    ...SHADOWS.base,
    marginBottom: SPACING.xl,
  },
  inputContainer: {
    marginBottom: SPACING.xl,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: BORDER_RADIUS.base,
    paddingHorizontal: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputIcon: {
    marginRight: SPACING.sm,
  },
  textInput: {
    flex: 1,
    height: 50,
    fontSize: FONTS.base,
    color: COLORS.text,
  },
  resetButton: {
    marginBottom: SPACING.lg,
  },
  disabledButton: {
    opacity: 0.7,
  },
  resetButtonGradient: {
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: FONTS.lg,
    fontWeight: '600',
  },
  successMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.safeBg,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginBottom: SPACING.lg,
  },
  successText: {
    color: COLORS.success,
    fontSize: FONTS.sm,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  backToLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
  },
  backToLoginText: {
    color: COLORS.primary,
    fontSize: FONTS.base,
    fontWeight: '500',
    marginLeft: SPACING.xs,
  },
  helpSection: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.lg,
    marginBottom: SPACING.base,
    ...SHADOWS.sm,
  },
  helpTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  helpText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.base,
  },
  contactSupport: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  contactSupportText: {
    color: COLORS.accent,
    fontSize: FONTS.sm,
    fontWeight: '500',
    marginLeft: SPACING.xs,
  },
  emergencySection: {
    backgroundColor: COLORS.emergencyBg,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.errorLight,
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  emergencyTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.error,
    marginLeft: SPACING.xs,
  },
  emergencyText: {
    fontSize: FONTS.sm,
    color: COLORS.error,
    lineHeight: 18,
    marginBottom: SPACING.base,
  },
  emergencyButton: {
    backgroundColor: COLORS.error,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    alignSelf: 'flex-start',
  },
  emergencyButtonText: {
    color: COLORS.surface,
    fontSize: FONTS.sm,
    fontWeight: '600',
  },
});

export default ForgotPasswordScreen;
