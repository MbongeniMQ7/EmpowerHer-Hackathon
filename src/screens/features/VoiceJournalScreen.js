import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const VoiceJournalScreen = ({ navigation }) => {
  const [journalEntries, setJournalEntries] = useState([
    {
      id: 1,
      type: 'text',
      timestamp: new Date(Date.now() - 86400000),
      content: 'Today was challenging but I feel stronger. Each day brings new hope and I am learning to trust my instincts more.',
      mood: 3,
      tags: ['healing', 'strength'],
    },
    {
      id: 2,
      type: 'text',
      timestamp: new Date(Date.now() - 172800000),
      content: 'Grateful for small moments of peace today. The support group helped me feel less alone in this journey.',
      mood: 4,
      tags: ['grateful', 'support'],
    }
  ]);
  const [showTextEntry, setShowTextEntry] = useState(false);
  const [textEntry, setTextEntry] = useState('');
  const [selectedMood, setSelectedMood] = useState(3);

  const moodOptions = [
    { value: 1, emoji: '😢', label: 'Very Sad', color: COLORS.error },
    { value: 2, emoji: '😔', label: 'Sad', color: '#FF8A80' },
    { value: 3, emoji: '😐', label: 'Neutral', color: COLORS.textSecondary },
    { value: 4, emoji: '😊', label: 'Good', color: COLORS.secondary },
    { value: 5, emoji: '😄', label: 'Very Happy', color: COLORS.success },
  ];

  const handleSaveEntry = () => {
    if (textEntry.trim().length === 0) {
      Alert.alert('Empty Entry', 'Please write something in your journal entry.');
      return;
    }

    const newEntry = {
      id: Date.now(),
      type: 'text',
      timestamp: new Date(),
      content: textEntry.trim(),
      mood: selectedMood,
      tags: [],
    };

    setJournalEntries(prev => [newEntry, ...prev]);
    setTextEntry('');
    setSelectedMood(3);
    setShowTextEntry(false);
    
    Alert.alert('Entry Saved', 'Your journal entry has been saved securely.');
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 24) {
      return hours === 0 ? 'Just now' : `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };

  const getMoodInfo = (mood) => {
    return moodOptions.find(option => option.value === mood) || moodOptions[2];
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Journal</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowTextEntry(true)}
        >
          <Ionicons name="add" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowTextEntry(true)}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.primaryLight]}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="create" size={24} color={COLORS.surface} />
              <Text style={styles.actionText}>Write Entry</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => Alert.alert('Coming Soon', 'Voice recording will be available in the next update.')}
          >
            <View style={styles.actionContent}>
              <Ionicons name="mic" size={24} color={COLORS.accent} />
              <Text style={styles.actionTextSecondary}>Voice Note</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Journal Entries */}
        <View style={styles.entriesSection}>
          <Text style={styles.sectionTitle}>Your Entries ({journalEntries.length})</Text>
          
          {journalEntries.length > 0 ? (
            journalEntries.map((entry) => {
              const moodInfo = getMoodInfo(entry.mood);
              return (
                <View key={entry.id} style={styles.entryCard}>
                  <View style={styles.entryHeader}>
                    <View style={styles.entryMood}>
                      <Text style={styles.moodEmoji}>{moodInfo.emoji}</Text>
                      <Text style={[styles.moodLabel, { color: moodInfo.color }]}>
                        {moodInfo.label}
                      </Text>
                    </View>
                    <Text style={styles.entryTime}>
                      {formatTimestamp(entry.timestamp)}
                    </Text>
                  </View>
                  
                  <Text style={styles.entryContent}>{entry.content}</Text>
                  
                  <View style={styles.entryFooter}>
                    <Text style={styles.entryWordCount}>
                      {entry.content.split(' ').length} words
                    </Text>
                    <View style={styles.entryActions}>
                      <TouchableOpacity style={styles.entryAction}>
                        <Ionicons name="heart-outline" size={16} color={COLORS.textLight} />
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.entryAction}>
                        <Ionicons name="bookmark-outline" size={16} color={COLORS.textLight} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="book-outline" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyStateTitle}>No entries yet</Text>
              <Text style={styles.emptyStateDescription}>
                Start your healing journey by writing your first journal entry
              </Text>
              <TouchableOpacity 
                style={styles.emptyStateButton}
                onPress={() => setShowTextEntry(true)}
              >
                <Text style={styles.emptyStateButtonText}>Write First Entry</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Text Entry Modal */}
      <Modal
        visible={showTextEntry}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowTextEntry(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity 
              style={styles.modalBackButton}
              onPress={() => setShowTextEntry(false)}
            >
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>New Entry</Text>
            <TouchableOpacity 
              style={styles.modalSaveButton}
              onPress={handleSaveEntry}
            >
              <Text style={styles.modalSaveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Mood Selector */}
            <View style={styles.moodSection}>
              <Text style={styles.moodTitle}>How are you feeling?</Text>
              <View style={styles.moodOptions}>
                {moodOptions.map((mood) => (
                  <TouchableOpacity
                    key={mood.value}
                    style={[
                      styles.moodOption,
                      selectedMood === mood.value && styles.selectedMood,
                      { borderColor: mood.color }
                    ]}
                    onPress={() => setSelectedMood(mood.value)}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text style={[styles.moodText, { color: mood.color }]}>
                      {mood.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Text Input */}
            <View style={styles.textSection}>
              <Text style={styles.textTitle}>What's on your mind?</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Write your thoughts here... This is a safe space for you to express yourself freely."
                placeholderTextColor={COLORS.textLight}
                multiline
                textAlignVertical="top"
                value={textEntry}
                onChangeText={setTextEntry}
                autoFocus
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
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
    borderBottomColor: COLORS.surfaceLight,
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
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    gap: SPACING.base,
  },
  actionButton: {
    flex: 1,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  actionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.base,
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.base,
    backgroundColor: COLORS.surface,
  },
  actionText: {
    color: COLORS.surface,
    fontSize: FONTS.base,
    fontWeight: '600',
    marginLeft: SPACING.sm,
  },
  actionTextSecondary: {
    color: COLORS.accent,
    fontSize: FONTS.base,
    fontWeight: '600',
    marginLeft: SPACING.sm,
  },
  entriesSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  entryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.lg,
    marginBottom: SPACING.base,
    ...SHADOWS.sm,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  entryMood: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 18,
    marginRight: SPACING.xs,
  },
  moodLabel: {
    fontSize: FONTS.sm,
    fontWeight: '500',
  },
  entryTime: {
    fontSize: FONTS.xs,
    color: COLORS.textLight,
  },
  entryContent: {
    fontSize: FONTS.base,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },
  entryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryWordCount: {
    fontSize: FONTS.xs,
    color: COLORS.textLight,
  },
  entryActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  entryAction: {
    padding: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xl * 2,
  },
  emptyStateTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: SPACING.base,
    marginBottom: SPACING.sm,
  },
  emptyStateDescription: {
    fontSize: FONTS.base,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  emptyStateButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
  },
  emptyStateButtonText: {
    color: COLORS.surface,
    fontSize: FONTS.base,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surfaceLight,
  },
  modalBackButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  modalSaveButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.base,
  },
  modalSaveText: {
    color: COLORS.surface,
    fontSize: FONTS.base,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  moodSection: {
    marginVertical: SPACING.lg,
  },
  moodTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  moodOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  moodOption: {
    alignItems: 'center',
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: COLORS.surface,
    minWidth: 60,
  },
  selectedMood: {
    backgroundColor: `${COLORS.primary}10`,
  },
  moodText: {
    fontSize: FONTS.xs,
    fontWeight: '500',
    marginTop: 4,
  },
  textSection: {
    marginBottom: SPACING.xl,
  },
  textTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.base,
  },
  textInput: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    padding: SPACING.lg,
    fontSize: FONTS.base,
    color: COLORS.text,
    minHeight: 200,
    ...SHADOWS.sm,
  },
});

export default VoiceJournalScreen;
