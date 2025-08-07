import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const JournalScreen = ({ navigation }) => {
  const [entries, setEntries] = useState([
    {
      id: 1,
      title: 'Feeling Strong Today',
      content: 'Today I realized how far I have come. Each day brings new hope.',
      date: '2024-01-15',
      mood: 'positive',
      isPrivate: true
    },
    {
      id: 2,
      title: 'Challenging Moments',
      content: 'Had some difficult moments but I used my coping strategies.',
      date: '2024-01-14',
      mood: 'neutral',
      isPrivate: true
    }
  ]);

  const [searchText, setSearchText] = useState('');

  const filteredEntries = entries.filter(entry => 
    entry.title.toLowerCase().includes(searchText.toLowerCase()) ||
    entry.content.toLowerCase().includes(searchText.toLowerCase())
  );

  const getMoodIcon = (mood) => {
    switch (mood) {
      case 'positive': return '😊';
      case 'neutral': return '😐';
      case 'negative': return '😔';
      default: return '😐';
    }
  };

  const getMoodColor = (mood) => {
    switch (mood) {
      case 'positive': return COLORS.success;
      case 'neutral': return COLORS.secondary;
      case 'negative': return COLORS.error;
      default: return COLORS.textSecondary;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Journal</Text>
        <Text style={styles.headerSubtitle}>Your private thoughts & feelings</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Ionicons name="search" size={20} color={COLORS.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search your entries..."
              placeholderTextColor={COLORS.textLight}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.newEntryButton}
            onPress={() => navigation.navigate('VoiceJournal')}
          >
            <LinearGradient
              colors={[COLORS.accent, COLORS.accentLight]}
              style={styles.newEntryGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="add" size={24} color={COLORS.surface} />
              <Text style={styles.newEntryText}>New Entry</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.voiceEntryButton}
            onPress={() => navigation.navigate('VoiceJournal')}
          >
            <View style={styles.voiceEntryContent}>
              <Ionicons name="mic" size={24} color={COLORS.primary} />
              <Text style={styles.voiceEntryText}>Voice Journal</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Journal Entries */}
        <View style={styles.entriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Entries</Text>
            <Text style={styles.sectionCount}>{filteredEntries.length} entries</Text>
          </View>

          {filteredEntries.length > 0 ? (
            filteredEntries.map((entry) => (
              <TouchableOpacity key={entry.id} style={styles.entryCard}>
                <View style={styles.entryHeader}>
                  <View style={styles.entryMood}>
                    <Text style={styles.moodEmoji}>{getMoodIcon(entry.mood)}</Text>
                    <Text style={[styles.entryDate, { color: getMoodColor(entry.mood) }]}>
                      {new Date(entry.date).toLocaleDateString()}
                    </Text>
                  </View>
                  <View style={styles.entryActions}>
                    <Ionicons 
                      name={entry.isPrivate ? "lock-closed" : "lock-open"} 
                      size={16} 
                      color={COLORS.textSecondary} 
                    />
                  </View>
                </View>
                <Text style={styles.entryTitle}>{entry.title}</Text>
                <Text style={styles.entryContent} numberOfLines={3}>
                  {entry.content}
                </Text>
                <View style={styles.entryFooter}>
                  <Text style={styles.entryWordCount}>
                    {entry.content.split(' ').length} words
                  </Text>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.textLight} />
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="book-outline" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyStateTitle}>No entries found</Text>
              <Text style={styles.emptyStateDescription}>
                {searchText ? 'Try different search terms' : 'Start your healing journey by writing your first entry'}
              </Text>
              {!searchText && (
                <TouchableOpacity 
                  style={styles.emptyStateButton}
                  onPress={() => navigation.navigate('VoiceJournal')}
                >
                  <Text style={styles.emptyStateButtonText}>Create Your First Entry</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        {/* Wellness Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Journaling Tips</Text>
          <View style={styles.tipCard}>
            <Ionicons name="lightbulb" size={20} color={COLORS.secondary} />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Write Without Judgment</Text>
              <Text style={styles.tipDescription}>
                Let your thoughts flow freely. There's no right or wrong way to journal.
              </Text>
            </View>
          </View>
          <View style={styles.tipCard}>
            <Ionicons name="time" size={20} color={COLORS.accent} />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Set a Regular Time</Text>
              <Text style={styles.tipDescription}>
                Try to write at the same time each day to build a healthy routine.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
  },
  headerTitle: {
    fontSize: FONTS['2xl'],
    fontWeight: 'bold',
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    ...SHADOWS.sm,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: FONTS.base,
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
    gap: SPACING.base,
  },
  newEntryButton: {
    flex: 2,
    borderRadius: BORDER_RADIUS.xl,
    ...SHADOWS.base,
  },
  newEntryGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
  },
  newEntryText: {
    color: COLORS.surface,
    fontSize: FONTS.base,
    fontWeight: '600',
    marginLeft: SPACING.sm,
  },
  voiceEntryButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    ...SHADOWS.sm,
  },
  voiceEntryContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.sm,
  },
  voiceEntryText: {
    color: COLORS.primary,
    fontSize: FONTS.sm,
    fontWeight: '600',
    marginTop: 4,
  },
  entriesSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  sectionTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  sectionCount: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  entryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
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
    fontSize: 20,
    marginRight: SPACING.sm,
  },
  entryDate: {
    fontSize: FONTS.sm,
    fontWeight: '500',
  },
  entryActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entryTitle: {
    fontSize: FONTS.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  entryContent: {
    fontSize: FONTS.base,
    color: COLORS.textSecondary,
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
    paddingHorizontal: SPACING.xl,
  },
  emptyStateButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: SPACING.base,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
  },
  emptyStateButtonText: {
    color: COLORS.surface,
    fontSize: FONTS.base,
    fontWeight: '600',
  },
  tipsSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.surface,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.base,
    marginTop: SPACING.sm,
    ...SHADOWS.sm,
  },
  tipContent: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  tipTitle: {
    fontSize: FONTS.base,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  bottomSpacing: {
    height: SPACING.xl,
  },
});

export default JournalScreen;
