import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import MonetizationService from '../../services/MonetizationService';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const TherapySessionsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [hasAccess, setHasAccess] = useState(false);
  const [bookedSessions, setBookedSessions] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkAccess();
    loadBookedSessions();
  }, []);

  const checkAccess = async () => {
    const access = await MonetizationService.hasFeatureAccess(user?.uid, 'therapy_sessions');
    setHasAccess(access);
  };

  const loadBookedSessions = async () => {
    // In production, this would fetch user's booked sessions
    setBookedSessions([
      {
        id: '1',
        therapistName: 'Dr. Sarah Williams',
        specialty: 'Trauma & PTSD',
        date: new Date(2024, 2, 15, 10, 0),
        duration: '50 minutes',
        type: 'Video Call',
        status: 'upcoming',
      },
    ]);
  };

  const handleBookSession = async (therapistId, sessionType, dateTime) => {
    setLoading(true);
    
    try {
      const result = await MonetizationService.bookTherapySession(
        user.uid,
        therapistId,
        sessionType,
        dateTime
      );

      if (result.success) {
        setShowBookingModal(false);
        Alert.alert(
          'Session Booked! 🎉',
          'Your therapy session has been scheduled. You\'ll receive a confirmation email shortly.',
          [{ text: 'View Sessions', onPress: loadBookedSessions }]
        );
      } else {
        Alert.alert('Booking Error', 'Unable to book session. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const therapists = [
    {
      id: 'dr_sarah',
      name: 'Dr. Sarah Williams',
      title: 'Clinical Psychologist',
      specialty: 'Trauma & PTSD',
      rating: 4.9,
      experience: '12 years',
      languages: ['English', 'Afrikaans'],
      rate: 299.99,
      availability: 'Next available: Tomorrow',
      photo: '👩‍⚕️',
      description: 'Specializes in trauma-informed therapy and EMDR techniques.',
      credentials: ['PhD Clinical Psychology', 'EMDR Certified', 'Trauma Specialist'],
    },
    {
      id: 'dr_michael',
      name: 'Dr. Michael Chen',
      title: 'Licensed Therapist',
      specialty: 'CBT & Anxiety',
      rating: 4.8,
      experience: '10 years',
      languages: ['English', 'Mandarin'],
      rate: 279.99,
      availability: 'Next available: Today 3PM',
      photo: '👨‍⚕️',
      description: 'Expert in Cognitive Behavioral Therapy and anxiety disorders.',
      credentials: ['MA Clinical Psychology', 'CBT Certified', 'Anxiety Specialist'],
    },
    {
      id: 'dr_amara',
      name: 'Dr. Amara Okafor',
      title: 'Trauma Counselor',
      specialty: 'Cultural Trauma',
      rating: 4.9,
      experience: '15 years',
      languages: ['English', 'Yoruba', 'French'],
      rate: 319.99,
      availability: 'Next available: Mon 9AM',
      photo: '👩🏾‍⚕️',
      description: 'Focuses on culturally responsive trauma therapy.',
      credentials: ['PhD Psychology', 'Cultural Trauma Expert', 'Community Advocate'],
    },
  ];

  const TherapistCard = ({ therapist }) => (
    <View style={styles.therapistCard}>
      <View style={styles.therapistHeader}>
        <View style={styles.therapistPhoto}>
          <Text style={styles.therapistEmoji}>{therapist.photo}</Text>
        </View>
        <View style={styles.therapistInfo}>
          <Text style={styles.therapistName}>{therapist.name}</Text>
          <Text style={styles.therapistTitle}>{therapist.title}</Text>
          <View style={styles.therapistMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.metaText}>{therapist.rating}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color={COLORS.textSecondary} />
              <Text style={styles.metaText}>{therapist.experience}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.therapistRate}>R{therapist.rate}</Text>
      </View>

      <View style={styles.therapistDetails}>
        <Text style={styles.therapistSpecialty}>{therapist.specialty}</Text>
        <Text style={styles.therapistDescription}>{therapist.description}</Text>
        
        <View style={styles.therapistCredentials}>
          {therapist.credentials.map((credential, index) => (
            <View key={index} style={styles.credentialChip}>
              <Text style={styles.credentialText}>{credential}</Text>
            </View>
          ))}
        </View>

        <View style={styles.therapistLanguages}>
          <Ionicons name="language" size={16} color={COLORS.textSecondary} />
          <Text style={styles.languageText}>{therapist.languages.join(', ')}</Text>
        </View>

        <Text style={styles.availabilityText}>{therapist.availability}</Text>
      </View>

      <View style={styles.therapistActions}>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => {
            setSelectedTherapist(therapist);
            setShowBookingModal(true);
          }}
        >
          <Ionicons name="calendar" size={16} color={COLORS.textOnPrimary} />
          <Text style={styles.bookButtonText}>Book Session</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const SessionCard = ({ session }) => (
    <View style={styles.sessionCard}>
      <View style={styles.sessionHeader}>
        <View>
          <Text style={styles.sessionTherapist}>{session.therapistName}</Text>
          <Text style={styles.sessionSpecialty}>{session.specialty}</Text>
        </View>
        <View style={[styles.sessionStatus, 
          session.status === 'upcoming' && styles.sessionStatusUpcoming,
          session.status === 'completed' && styles.sessionStatusCompleted
        ]}>
          <Text style={[styles.sessionStatusText,
            session.status === 'upcoming' && styles.sessionStatusTextUpcoming,
            session.status === 'completed' && styles.sessionStatusTextCompleted
          ]}>
            {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.sessionDetails}>
        <View style={styles.sessionDetailItem}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.sessionDetailText}>
            {session.date.toLocaleDateString()} at {session.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </Text>
        </View>
        <View style={styles.sessionDetailItem}>
          <Ionicons name="time-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.sessionDetailText}>{session.duration}</Text>
        </View>
        <View style={styles.sessionDetailItem}>
          <Ionicons name="videocam-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.sessionDetailText}>{session.type}</Text>
        </View>
      </View>

      {session.status === 'upcoming' && (
        <TouchableOpacity style={styles.joinButton}>
          <Text style={styles.joinButtonText}>Join Session</Text>
          <Ionicons name="arrow-forward" size={16} color={COLORS.textOnPrimary} />
        </TouchableOpacity>
      )}
    </View>
  );

  const BookingModal = () => (
    <Modal
      visible={showBookingModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowBookingModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Book Session</Text>
            <TouchableOpacity onPress={() => setShowBookingModal(false)}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          {selectedTherapist && (
            <View style={styles.modalBody}>
              <Text style={styles.selectedTherapist}>{selectedTherapist.name}</Text>
              <Text style={styles.selectedSpecialty}>{selectedTherapist.specialty}</Text>

              <View style={styles.bookingForm}>
                <Text style={styles.formLabel}>Preferred Date & Time</Text>
                <TouchableOpacity style={styles.dateInput}>
                  <Ionicons name="calendar" size={20} color={COLORS.textSecondary} />
                  <Text style={styles.dateInputText}>Select Date & Time</Text>
                </TouchableOpacity>

                <Text style={styles.formLabel}>Session Type</Text>
                <View style={styles.sessionTypeOptions}>
                  <TouchableOpacity style={[styles.sessionTypeOption, styles.sessionTypeOptionSelected]}>
                    <Text style={[styles.sessionTypeText, styles.sessionTypeTextSelected]}>Video Call</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.sessionTypeOption}>
                    <Text style={styles.sessionTypeText}>Phone Call</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.formLabel}>Notes (Optional)</Text>
                <TextInput
                  style={styles.notesInput}
                  placeholder="Anything you'd like your therapist to know..."
                  multiline
                  rows={3}
                />

                <View style={styles.bookingSummary}>
                  <Text style={styles.summaryText}>Session Fee: R{selectedTherapist.rate}</Text>
                  <Text style={styles.summaryNote}>
                    Cancellation up to 24 hours before session
                  </Text>
                </View>

                <TouchableOpacity 
                  style={styles.confirmBookingButton}
                  onPress={() => handleBookSession(selectedTherapist.id, 'video', new Date())}
                >
                  <Text style={styles.confirmBookingText}>Confirm Booking</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );

  if (!hasAccess) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Therapy Sessions</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.noAccessContainer}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.noAccessCard}
          >
            <Ionicons name="medical" size={48} color={COLORS.textOnPrimary} />
            <Text style={styles.noAccessTitle}>Professional Therapy</Text>
            <Text style={styles.noAccessDescription}>
              Connect with licensed therapists specialized in trauma and recovery
            </Text>
            
            <View style={styles.featureList}>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.featureText}>Licensed professionals</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.featureText}>Video & phone sessions</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.textOnPrimary} />
                <Text style={styles.featureText}>Trauma-informed care</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.upgradeButton}
              onPress={() => navigation.navigate('Subscription')}
            >
              <Text style={styles.upgradeButtonText}>Upgrade to Access</Text>
              <Ionicons name="arrow-forward" size={16} color={COLORS.accent} />
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Therapy Sessions</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* My Sessions */}
        {bookedSessions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>My Sessions</Text>
            {bookedSessions.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))}
          </View>
        )}

        {/* Available Therapists */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Therapists</Text>
          <Text style={styles.sectionDescription}>
            All therapists are licensed professionals with specialized training in trauma-informed care.
          </Text>
          
          {therapists.map((therapist) => (
            <TherapistCard key={therapist.id} therapist={therapist} />
          ))}
        </View>

        {/* Support Information */}
        <View style={styles.supportSection}>
          <Text style={styles.supportTitle}>Need Help?</Text>
          <Text style={styles.supportDescription}>
            If you're experiencing a crisis, please contact emergency services or a crisis hotline immediately.
          </Text>
          
          <View style={styles.emergencyContacts}>
            <TouchableOpacity style={styles.emergencyButton}>
              <Ionicons name="call" size={20} color={COLORS.danger} />
              <Text style={styles.emergencyButtonText}>Crisis Hotline</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emergencyButton}>
              <Ionicons name="chatbubbles" size={20} color={COLORS.accent} />
              <Text style={styles.emergencyButtonText}>24/7 Chat Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <BookingModal />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  sectionDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.base,
    lineHeight: 20,
  },
  therapistCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    marginBottom: SPACING.base,
    ...SHADOWS.base,
  },
  therapistHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  therapistPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.base,
  },
  therapistEmoji: {
    fontSize: 24,
  },
  therapistInfo: {
    flex: 1,
  },
  therapistName: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  therapistTitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  therapistMeta: {
    flexDirection: 'row',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.base,
  },
  metaText: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  therapistRate: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.accent,
  },
  therapistDetails: {
    marginBottom: SPACING.base,
  },
  therapistSpecialty: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.accent,
    marginBottom: SPACING.xs,
  },
  therapistDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
  therapistCredentials: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.sm,
  },
  credentialChip: {
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    marginRight: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  credentialText: {
    fontSize: FONTS.xs,
    color: COLORS.primary,
    fontWeight: '500',
  },
  therapistLanguages: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  languageText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  availabilityText: {
    fontSize: FONTS.sm,
    color: COLORS.safe,
    fontWeight: '500',
  },
  therapistActions: {
    alignItems: 'flex-end',
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
  },
  bookButtonText: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.textOnPrimary,
    marginLeft: SPACING.xs,
  },
  sessionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.base,
    marginBottom: SPACING.base,
    ...SHADOWS.sm,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  sessionTherapist: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  sessionSpecialty: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  sessionStatus: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  sessionStatusUpcoming: {
    backgroundColor: COLORS.safeBg,
  },
  sessionStatusCompleted: {
    backgroundColor: COLORS.primaryBg,
  },
  sessionStatusText: {
    fontSize: FONTS.xs,
    fontWeight: '600',
  },
  sessionStatusTextUpcoming: {
    color: COLORS.safe,
  },
  sessionStatusTextCompleted: {
    color: COLORS.primary,
  },
  sessionDetails: {
    marginBottom: SPACING.base,
  },
  sessionDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  sessionDetailText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.safe,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
  },
  joinButtonText: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.textOnPrimary,
    marginRight: SPACING.xs,
  },
  supportSection: {
    backgroundColor: COLORS.surface,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.base,
    ...SHADOWS.sm,
  },
  supportTitle: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  supportDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.base,
  },
  emergencyContacts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    flex: 0.48,
    justifyContent: 'center',
  },
  emergencyButtonText: {
    fontSize: FONTS.sm,
    fontWeight: '500',
    color: COLORS.text,
    marginLeft: SPACING.xs,
  },
  // No Access Styles
  noAccessContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  noAccessCard: {
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    width: '100%',
  },
  noAccessTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
    marginTop: SPACING.base,
    marginBottom: SPACING.sm,
  },
  noAccessDescription: {
    fontSize: FONTS.base,
    color: COLORS.textOnPrimary,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: SPACING.lg,
    lineHeight: 22,
  },
  featureList: {
    alignItems: 'flex-start',
    marginBottom: SPACING.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  featureText: {
    fontSize: FONTS.base,
    color: COLORS.textOnPrimary,
    marginLeft: SPACING.sm,
    opacity: 0.9,
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.textOnPrimary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
  },
  upgradeButtonText: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.accent,
    marginRight: SPACING.sm,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderTopRightRadius: BORDER_RADIUS.lg,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  modalBody: {
    padding: SPACING.lg,
  },
  selectedTherapist: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  selectedSpecialty: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },
  bookingForm: {
    gap: SPACING.base,
  },
  formLabel: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dateInputText: {
    fontSize: FONTS.base,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  sessionTypeOptions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  sessionTypeOption: {
    flex: 1,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  sessionTypeOptionSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentBg,
  },
  sessionTypeText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  sessionTypeTextSelected: {
    color: COLORS.accent,
    fontWeight: '600',
  },
  notesInput: {
    backgroundColor: COLORS.background,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 80,
    textAlignVertical: 'top',
  },
  bookingSummary: {
    backgroundColor: COLORS.primaryBg,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
  },
  summaryText: {
    fontSize: FONTS.base,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  summaryNote: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  confirmBookingButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    alignItems: 'center',
  },
  confirmBookingText: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.textOnPrimary,
  },
});

export default TherapySessionsScreen;
