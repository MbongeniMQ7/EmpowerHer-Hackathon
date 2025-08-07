import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import MonetizationService from '../../services/MonetizationService';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const AICoachingScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    checkAccess();
    loadWelcomeMessage();
  }, []);

  const checkAccess = async () => {
    const access = await MonetizationService.hasFeatureAccess(user.uid, 'ai_mental_health_coaching');
    setHasAccess(access.hasAccess);
    
    if (!access.hasAccess) {
      Alert.alert(
        'Premium Feature',
        'AI Mental Health Coaching is available with a Premium subscription.',
        [
          { text: 'Back', onPress: () => navigation.goBack() },
          { text: 'Upgrade', onPress: () => navigation.navigate('Subscription') }
        ]
      );
    }
  };

  const loadWelcomeMessage = () => {
    const welcomeMessage = {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your AI Mental Health Coach. I'm here to provide support, coping strategies, and a safe space to process your thoughts. How are you feeling today?",
      timestamp: new Date(),
      supportLevel: 'gentle'
    };
    setMessages([welcomeMessage]);
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputText.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    // Simulate AI response (in production, this would call an AI service)
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputText);
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse.content,
        timestamp: new Date(),
        supportLevel: aiResponse.supportLevel,
        resources: aiResponse.resources
      };

      setMessages(prev => [...prev, aiMessage]);
      setLoading(false);
    }, 2000);
  };

  const generateAIResponse = (userInput) => {
    // This is a simplified AI response generator
    // In production, this would integrate with actual AI services
    const input = userInput.toLowerCase();
    
    if (input.includes('anxious') || input.includes('worried') || input.includes('scared')) {
      return {
        content: "I hear that you're feeling anxious. That's completely understandable - anxiety is your mind's way of trying to protect you. Let's try a grounding technique: Can you name 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste?",
        supportLevel: 'immediate',
        resources: ['breathing_exercises', 'grounding_techniques']
      };
    }
    
    if (input.includes('sad') || input.includes('depressed') || input.includes('lonely')) {
      return {
        content: "I'm sorry you're feeling this way. Your feelings are valid, and you don't have to go through this alone. Remember that healing isn't linear - it's okay to have difficult days. What's one small thing that brought you even a moment of peace recently?",
        supportLevel: 'empathetic',
        resources: ['mood_tracking', 'support_groups']
      };
    }
    
    if (input.includes('angry') || input.includes('frustrated') || input.includes('mad')) {
      return {
        content: "Anger is often a protective emotion - it can signal that your boundaries have been crossed. It's okay to feel angry. Let's channel this energy constructively. Would you like to try some physical release techniques or talk through what's triggering these feelings?",
        supportLevel: 'validating',
        resources: ['anger_management', 'boundary_setting']
      };
    }
    
    if (input.includes('progress') || input.includes('better') || input.includes('good')) {
      return {
        content: "I'm so proud of your progress! Recognizing positive changes, even small ones, is incredibly important. You're showing real strength and resilience. What strategies have been most helpful for you lately?",
        supportLevel: 'encouraging',
        resources: ['progress_tracking', 'self_care_plans']
      };
    }

    // Default supportive response
    return {
      content: "Thank you for sharing with me. I'm here to listen and support you. Everyone's healing journey is unique, and there's no 'right' way to feel. Would you like to explore some coping strategies, or is there something specific you'd like to talk about?",
      supportLevel: 'gentle',
      resources: ['general_support', 'coping_strategies']
    };
  };

  const ResourceCard = ({ resource }) => {
    const resourceInfo = {
      breathing_exercises: { icon: 'leaf-outline', title: 'Breathing Exercises', description: 'Calm your nervous system' },
      grounding_techniques: { icon: 'earth-outline', title: 'Grounding Techniques', description: 'Stay present and centered' },
      mood_tracking: { icon: 'trending-up-outline', title: 'Mood Tracking', description: 'Monitor your emotional patterns' },
      support_groups: { icon: 'people-outline', title: 'Support Groups', description: 'Connect with others who understand' },
      anger_management: { icon: 'flame-outline', title: 'Anger Management', description: 'Healthy ways to process anger' },
      boundary_setting: { icon: 'shield-outline', title: 'Boundary Setting', description: 'Protect your energy and space' },
    };

    const info = resourceInfo[resource] || { icon: 'help-circle-outline', title: 'Resource', description: 'Additional support' };

    return (
      <TouchableOpacity style={styles.resourceCard}>
        <Ionicons name={info.icon} size={20} color={COLORS.accent} />
        <View style={styles.resourceContent}>
          <Text style={styles.resourceTitle}>{info.title}</Text>
          <Text style={styles.resourceDescription}>{info.description}</Text>
        </View>
        <Ionicons name="arrow-forward" size={16} color={COLORS.textSecondary} />
      </TouchableOpacity>
    );
  };

  const MessageBubble = ({ message }) => (
    <View style={[
      styles.messageBubble,
      message.type === 'user' ? styles.userMessage : styles.aiMessage
    ]}>
      {message.type === 'ai' && (
        <View style={styles.aiHeader}>
          <Ionicons name="sparkles" size={16} color={COLORS.accent} />
          <Text style={styles.aiLabel}>AI Coach</Text>
        </View>
      )}
      
      <Text style={[
        styles.messageText,
        message.type === 'user' ? styles.userMessageText : styles.aiMessageText
      ]}>
        {message.content}
      </Text>

      {message.resources && (
        <View style={styles.resourcesContainer}>
          <Text style={styles.resourcesHeader}>Helpful Resources:</Text>
          {message.resources.map(resource => (
            <ResourceCard key={resource} resource={resource} />
          ))}
        </View>
      )}

      <Text style={styles.messageTime}>
        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>
    </View>
  );

  if (!hasAccess) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.noAccessContainer}>
          <Ionicons name="lock-closed" size={64} color={COLORS.textLight} />
          <Text style={styles.noAccessTitle}>Premium Feature</Text>
          <Text style={styles.noAccessDescription}>
            AI Mental Health Coaching requires a Premium subscription
          </Text>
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
        <View style={styles.headerTitle}>
          <Ionicons name="sparkles" size={20} color={COLORS.accent} />
          <Text style={styles.headerTitleText}>AI Coach</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="information-circle-outline" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
        {messages.map(message => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {loading && (
          <View style={styles.loadingMessage}>
            <Ionicons name="sparkles" size={16} color={COLORS.accent} />
            <Text style={styles.loadingText}>AI Coach is thinking...</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Share your thoughts..."
            placeholderTextColor={COLORS.textLight}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={!inputText.trim() || loading}
          >
            <Ionicons 
              name="send" 
              size={20} 
              color={inputText.trim() ? COLORS.textOnPrimary : COLORS.textLight} 
            />
          </TouchableOpacity>
        </View>
        
        <View style={styles.safetyNote}>
          <Ionicons name="shield-checkmark-outline" size={16} color={COLORS.safe} />
          <Text style={styles.safetyNoteText}>
            This is supportive AI. For emergencies, use SOS or contact professionals.
          </Text>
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitleText: {
    fontSize: FONTS.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: SPACING.lg,
  },
  messageBubble: {
    marginBottom: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
  },
  userMessage: {
    backgroundColor: COLORS.accent,
    alignSelf: 'flex-end',
    maxWidth: '80%',
  },
  aiMessage: {
    backgroundColor: COLORS.surface,
    alignSelf: 'flex-start',
    maxWidth: '85%',
    ...SHADOWS.sm,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  aiLabel: {
    fontSize: FONTS.xs,
    fontWeight: 'bold',
    color: COLORS.accent,
    marginLeft: SPACING.xs,
  },
  messageText: {
    fontSize: FONTS.base,
    lineHeight: 20,
  },
  userMessageText: {
    color: COLORS.textOnPrimary,
  },
  aiMessageText: {
    color: COLORS.text,
  },
  messageTime: {
    fontSize: FONTS.xs,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
    textAlign: 'right',
  },
  resourcesContainer: {
    marginTop: SPACING.base,
    paddingTop: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  resourcesHeader: {
    fontSize: FONTS.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.sm,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.xs,
  },
  resourceContent: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  resourceTitle: {
    fontSize: FONTS.sm,
    fontWeight: '500',
    color: COLORS.text,
  },
  resourceDescription: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
  },
  loadingMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.base,
  },
  loadingText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
    fontStyle: 'italic',
  },
  inputContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  textInput: {
    flex: 1,
    fontSize: FONTS.base,
    color: COLORS.text,
    maxHeight: 100,
    minHeight: 40,
    textAlignVertical: 'top',
  },
  sendButton: {
    backgroundColor: COLORS.accent,
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.sm,
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.textLight,
  },
  safetyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
  },
  safetyNoteText: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
    flex: 1,
  },
  noAccessContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  noAccessTitle: {
    fontSize: FONTS.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  noAccessDescription: {
    fontSize: FONTS.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default AICoachingScreen;
