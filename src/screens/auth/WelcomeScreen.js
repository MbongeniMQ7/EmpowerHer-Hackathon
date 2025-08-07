import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideAnim = new Animated.Value(0);

  const slides = [
    {
      icon: 'shield-checkmark-outline',
      title: 'Nokaneng',
      subtitle: 'Your Safe Companion',
      description: 'A secure, private space designed especially for your safety and well-being. You are not alone.',
      gradient: [COLORS.primary, COLORS.primaryLight]
    },
    {
      icon: 'heart-outline',
      title: 'You Are Strong',
      subtitle: 'Healing & Support',
      description: 'Access emotional support, daily affirmations, and tools to help you heal at your own pace.',
      gradient: [COLORS.accent, COLORS.accentLight]
    },
    {
      icon: 'location-outline',
      title: 'Always Protected',
      subtitle: 'Emergency & Safety',
      description: 'Silent SOS, location sharing, and instant access to local support services when you need them.',
      gradient: [COLORS.secondary, COLORS.secondaryLight]
    },
    {
      icon: 'lock-closed-outline',
      title: 'Your Privacy',
      subtitle: 'Complete Control',
      description: 'Everything is private and encrypted. You decide what to share and when. Your data belongs to you.',
      gradient: [COLORS.safe, COLORS.success]
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
      Animated.spring(slideAnim, {
        toValue: currentSlide + 1,
        useNativeDriver: true,
      }).start();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      Animated.spring(slideAnim, {
        toValue: currentSlide - 1,
        useNativeDriver: true,
      }).start();
    }
  };

  const goToAuth = (screenName) => {
    navigation.navigate(screenName);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={currentSlideData.gradient}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header with skip button */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => goToAuth('Login')}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Main content */}
        <View style={styles.content}>
          {/* Icon */}
          <View style={styles.iconContainer}>
            <Ionicons 
              name={currentSlideData.icon} 
              size={80} 
              color={COLORS.surface} 
            />
          </View>

          {/* Text content */}
          <View style={styles.textContainer}>
            <Text style={styles.title}>{currentSlideData.title}</Text>
            <Text style={styles.subtitle}>{currentSlideData.subtitle}</Text>
            <Text style={styles.description}>{currentSlideData.description}</Text>
          </View>

          {/* Slide indicators */}
          <View style={styles.indicators}>
            {slides.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === currentSlide ? styles.activeIndicator : styles.inactiveIndicator
                ]}
              />
            ))}
          </View>
        </View>

        {/* Navigation buttons */}
        <View style={styles.navigationContainer}>
          {/* Previous button */}
          <TouchableOpacity
            onPress={prevSlide}
            style={[
              styles.navButton,
              currentSlide === 0 && styles.disabledButton
            ]}
            disabled={currentSlide === 0}
          >
            <Ionicons 
              name="chevron-back" 
              size={24} 
              color={currentSlide === 0 ? COLORS.textLight : COLORS.surface} 
            />
          </TouchableOpacity>

          {/* Action button */}
          {currentSlide === slides.length - 1 ? (
            <TouchableOpacity
              onPress={() => goToAuth('Login')}
              style={styles.actionButton}
            >
              <Text style={styles.actionButtonText}>Get Started</Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={nextSlide}
              style={styles.nextButton}
            >
              <Text style={styles.nextButtonText}>Continue</Text>
            </TouchableOpacity>
          )}

          {/* Next button */}
          <TouchableOpacity
            onPress={nextSlide}
            style={[
              styles.navButton,
              currentSlide === slides.length - 1 && styles.disabledButton
            ]}
            disabled={currentSlide === slides.length - 1}
          >
            <Ionicons 
              name="chevron-forward" 
              size={24} 
              color={currentSlide === slides.length - 1 ? COLORS.textLight : COLORS.surface} 
            />
          </TouchableOpacity>
        </View>

        {/* Bottom actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity
            onPress={() => goToAuth('Login')}
            style={styles.loginButton}
          >
            <Text style={styles.loginText}>Already have an account? Sign In</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.base,
  },
  skipButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.base,
  },
  skipText: {
    color: COLORS.surface,
    fontSize: FONTS.base,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  iconContainer: {
    marginBottom: SPACING['2xl'],
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONTS['4xl'],
    fontWeight: 'bold',
    color: COLORS.surface,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONTS.xl,
    color: COLORS.surface,
    textAlign: 'center',
    marginBottom: SPACING.base,
    opacity: 0.9,
  },
  description: {
    fontSize: FONTS.base,
    color: COLORS.surface,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.8,
    maxWidth: width * 0.8,
  },
  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: COLORS.surface,
  },
  inactiveIndicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  navigationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  nextButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
  },
  nextButtonText: {
    color: COLORS.surface,
    fontSize: FONTS.base,
    fontWeight: '600',
  },
  actionButton: {
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButtonText: {
    color: COLORS.primary,
    fontSize: FONTS.base,
    fontWeight: '600',
    marginRight: SPACING.sm,
  },
  bottomActions: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  loginButton: {
    alignItems: 'center',
    paddingVertical: SPACING.base,
  },
  loginText: {
    color: COLORS.surface,
    fontSize: FONTS.sm,
    opacity: 0.8,
  },
});

export default WelcomeScreen;
