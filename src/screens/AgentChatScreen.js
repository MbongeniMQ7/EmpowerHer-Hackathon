import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AgentService from '../services/AgentService';
import WebSocketService from '../services/WebSocketService';

const AgentChatScreen = ({ route, navigation }) => {
  const { userId } = route.params;
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const scrollViewRef = useRef();

  useEffect(() => {
    initializeChat();
    setupWebSocket();
    loadChatHistory();

    return () => {
      WebSocketService.disconnect();
    };
  }, []);

  const initializeChat = () => {
    // Add welcome message
    setMessages([
      {
        id: Date.now(),
        type: 'agent',
        content: 'Hello! I\'m here to support you. You can share your thoughts, concerns, or ask questions. How are you feeling today?',
        timestamp: new Date(),
        isWelcome: true,
      },
    ]);
  };

  const setupWebSocket = async () => {
    try {
      await WebSocketService.connect(userId);
      
      // Listen for real-time agent responses
      WebSocketService.onMessage('agent_response', handleAgentResponse);
      
      // Listen for crisis alerts
      WebSocketService.onMessage('crisis_alert', handleCrisisAlert);
      
      // Listen for connection status
      WebSocketService.onConnection({
        onConnect: () => setIsConnected(true),
        onDisconnect: () => setIsConnected(false),
      });

    } catch (error) {
      console.error('Error setting up WebSocket:', error);
    }
  };

  const loadChatHistory = async () => {
    try {
      const result = await AgentService.getConversationHistory(userId, 20);
      if (result.success && result.data.conversations) {
        const historyMessages = result.data.conversations.map(conv => ({
          id: conv.id,
          type: conv.type === 'user' ? 'user' : 'agent',
          content: conv.content,
          timestamp: new Date(conv.timestamp),
        }));
        setMessages(prev => [...historyMessages, ...prev]);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const handleAgentResponse = (responseData) => {
    const newMessage = {
      id: Date.now(),
      type: 'agent',
      content: responseData.response || responseData.message,
      timestamp: new Date(),
      crisis_detected: responseData.crisis_detected,
      emotion_detected: responseData.emotion_detected,
      suggested_features: responseData.suggested_features,
    };

    setMessages(prev => [...prev, newMessage]);
    
    // Handle crisis detection
    if (responseData.crisis_detected) {
      handleCrisisResponse(responseData);
    }

    // Handle feature suggestions
    if (responseData.suggested_features && responseData.suggested_features.length > 0) {
      showFeatureSuggestions(responseData.suggested_features);
    }

    scrollToBottom();
  };

  const handleCrisisAlert = (alertData) => {
    Alert.alert(
      'Emergency Support Available',
      alertData.message || 'We detected you might need immediate support. Would you like to connect with emergency services?',
      [
        {
          text: 'Not Now',
          style: 'cancel',
        },
        {
          text: 'Get Help',
          onPress: () => handleEmergencyAction(alertData),
          style: 'destructive',
        },
      ]
    );
  };

  const handleEmergencyAction = async (alertData) => {
    try {
      const result = await AgentService.handleEmergencyAction(
        userId,
        alertData.emergency_type || 'crisis_detected',
        alertData.severity || 'high',
        alertData.context || 'User requested emergency support'
      );

      if (result.success) {
        // Navigate to emergency screen or show emergency contacts
        navigation.navigate('EmergencyContacts', { emergencyData: result.data });
      }
    } catch (error) {
      console.error('Error handling emergency action:', error);
      Alert.alert('Error', 'Failed to activate emergency support. Please call emergency services directly.');
    }
  };

  const showFeatureSuggestions = (suggestions) => {
    const suggestionText = suggestions.map(s => `• ${s.name}: ${s.description}`).join('\\n');
    
    Alert.alert(
      'Helpful Resources Available',
      `Based on our conversation, these resources might help:\\n\\n${suggestionText}`,
      [
        {
          text: 'Maybe Later',
          style: 'cancel',
        },
        {
          text: 'Show Me',
          onPress: () => showResourceOptions(suggestions),
        },
      ]
    );
  };

  const showResourceOptions = (suggestions) => {
    navigation.navigate('ResourcesMenu', { suggestions });
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputText.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Try WebSocket first for real-time response
      if (isConnected) {
        WebSocketService.sendTextToAgent(userMessage.content);
      } else {
        // Fallback to HTTP API
        const result = await AgentService.sendTextMessage(userId, userMessage.content);
        
        if (result.success) {
          handleAgentResponse(result.data);
        } else {
          throw new Error(result.error);
        }
      }
    } catch (error) {
      console.error('Error sending message:', error);
      
      const errorMessage = {
        id: Date.now(),
        type: 'agent',
        content: 'I apologize, but I\'m having trouble responding right now. Please try again in a moment, or contact our support team if you need immediate help.',
        timestamp: new Date(),
        isError: true,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const renderMessage = (message) => {
    const isUser = message.type === 'user';
    
    return (
      <View
        key={message.id}
        style={[
          styles.messageContainer,
          isUser ? styles.userMessage : styles.agentMessage,
        ]}
      >
        <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.agentBubble]}>
          <Text style={[styles.messageText, isUser ? styles.userText : styles.agentText]}>
            {message.content}
          </Text>
          
          {message.crisis_detected && (
            <View style={styles.crisisIndicator}>
              <Ionicons name="warning" size={16} color="#ff6b6b" />
              <Text style={styles.crisisText}>Crisis support activated</Text>
            </View>
          )}
          
          {message.emotion_detected && (
            <Text style={styles.emotionText}>
              Detected emotion: {message.emotion_detected}
            </Text>
          )}
        </View>
        
        <Text style={styles.timestamp}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#2c3e50" />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={styles.headerText}>AI Support Agent</Text>
          <View style={styles.connectionStatus}>
            <View
              style={[
                styles.connectionDot,
                { backgroundColor: isConnected ? '#4CAF50' : '#ff6b6b' }
              ]}
            />
            <Text style={styles.connectionText}>
              {isConnected ? 'Connected' : 'Connecting...'}
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('AgentSettings')}>
          <Ionicons name="settings-outline" size={24} color="#2c3e50" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(renderMessage)}
        
        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#3498db" />
            <Text style={styles.loadingText}>AI is thinking...</Text>
          </View>
        )}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type your message here..."
          placeholderTextColor="#7f8c8d"
          multiline
          maxLength={1000}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={sendMessage}
          disabled={!inputText.trim() || isLoading}
        >
          <Ionicons
            name="send"
            size={20}
            color={!inputText.trim() ? '#bdc3c7' : '#fff'}
          />
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <ScrollView
        horizontal
        style={styles.quickActions}
        showsHorizontalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => navigation.navigate('VoiceAgent', { userId })}
        >
          <Ionicons name="mic" size={20} color="#3498db" />
          <Text style={styles.quickActionText}>Voice</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => navigation.navigate('CameraAgent', { userId })}
        >
          <Ionicons name="camera" size={20} color="#3498db" />
          <Text style={styles.quickActionText}>Camera</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => navigation.navigate('EmergencyContacts')}
        >
          <Ionicons name="call" size={20} color="#e74c3c" />
          <Text style={styles.quickActionText}>Emergency</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => navigation.navigate('SafeSpaces')}
        >
          <Ionicons name="location" size={20} color="#27ae60" />
          <Text style={styles.quickActionText}>Safe Places</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  headerTitle: {
    flex: 1,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
  },
  connectionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  connectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  connectionText: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  messagesContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  messagesContent: {
    padding: 16,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  agentMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  userBubble: {
    backgroundColor: '#3498db',
  },
  agentBubble: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: '#fff',
  },
  agentText: {
    color: '#2c3e50',
  },
  timestamp: {
    fontSize: 12,
    color: '#95a5a6',
    marginTop: 4,
  },
  crisisIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#ffe6e6',
    borderRadius: 8,
  },
  crisisText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#e74c3c',
    fontWeight: '500',
  },
  emotionText: {
    fontSize: 12,
    color: '#7f8c8d',
    fontStyle: 'italic',
    marginTop: 4,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#7f8c8d',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 16,
    maxHeight: 100,
    backgroundColor: '#f8f9fa',
  },
  sendButton: {
    marginLeft: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3498db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#ecf0f1',
  },
  quickActions: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
  },
  quickActionButton: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 4,
  },
  quickActionText: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
  },
});

export default AgentChatScreen;
