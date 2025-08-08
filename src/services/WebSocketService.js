import AsyncStorage from '@react-native-async-storage/async-storage';

// WebSocket configuration
const WS_BASE_URL = 'ws://localhost:8000'; // Update this for production
const RECONNECT_INTERVAL = 5000; // 5 seconds
const MAX_RECONNECT_ATTEMPTS = 5;

class WebSocketService {
  constructor() {
    this.ws = null;
    this.userId = null;
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.messageHandlers = new Map();
    this.connectionHandlers = [];
    this.heartbeatInterval = null;
  }

  /**
   * Initialize WebSocket connection
   */
  async connect(userId) {
    try {
      if (this.ws && this.isConnected) {
        console.log('WebSocket already connected');
        return;
      }

      this.userId = userId;
      const token = await AsyncStorage.getItem('userToken');
      
      // Construct WebSocket URL with authentication
      const wsUrl = `${WS_BASE_URL}/ws/${userId}${token ? `?token=${token}` : ''}`;
      
      this.ws = new WebSocket(wsUrl);
      
      this.ws.onopen = this.handleOpen.bind(this);
      this.ws.onmessage = this.handleMessage.bind(this);
      this.ws.onclose = this.handleClose.bind(this);
      this.ws.onerror = this.handleError.bind(this);

      console.log('Connecting to WebSocket...', wsUrl);
      
    } catch (error) {
      console.error('Error connecting to WebSocket:', error);
      this.handleReconnect();
    }
  }

  /**
   * Handle WebSocket connection opened
   */
  handleOpen(event) {
    console.log('WebSocket connected successfully');
    this.isConnected = true;
    this.reconnectAttempts = 0;
    
    // Start heartbeat
    this.startHeartbeat();
    
    // Notify connection handlers
    this.connectionHandlers.forEach(handler => {
      if (typeof handler.onConnect === 'function') {
        handler.onConnect();
      }
    });

    // Send initial connection message
    this.sendMessage({
      type: 'connection',
      data: {
        user_id: this.userId,
        timestamp: new Date().toISOString(),
        client_info: 'react-native-app'
      }
    });
  }

  /**
   * Handle WebSocket message received
   */
  handleMessage(event) {
    try {
      const message = JSON.parse(event.data);
      console.log('WebSocket message received:', message);

      // Handle different message types
      switch (message.type) {
        case 'agent_response':
          this.handleAgentResponse(message);
          break;
        case 'crisis_alert':
          this.handleCrisisAlert(message);
          break;
        case 'feature_trigger':
          this.handleFeatureTrigger(message);
          break;
        case 'notification':
          this.handleNotification(message);
          break;
        case 'heartbeat':
          this.handleHeartbeat(message);
          break;
        default:
          this.handleGenericMessage(message);
      }

    } catch (error) {
      console.error('Error parsing WebSocket message:', error);
    }
  }

  /**
   * Handle WebSocket connection closed
   */
  handleClose(event) {
    console.log('WebSocket connection closed:', event.code, event.reason);
    this.isConnected = false;
    this.stopHeartbeat();
    
    // Notify connection handlers
    this.connectionHandlers.forEach(handler => {
      if (typeof handler.onDisconnect === 'function') {
        handler.onDisconnect(event);
      }
    });

    // Attempt to reconnect if not a clean close
    if (event.code !== 1000) {
      this.handleReconnect();
    }
  }

  /**
   * Handle WebSocket error
   */
  handleError(error) {
    console.error('WebSocket error:', error);
    
    // Notify connection handlers
    this.connectionHandlers.forEach(handler => {
      if (typeof handler.onError === 'function') {
        handler.onError(error);
      }
    });
  }

  /**
   * Handle WebSocket reconnection
   */
  handleReconnect() {
    if (this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      console.log('Max reconnection attempts reached');
      return;
    }

    this.reconnectAttempts++;
    console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS})`);

    setTimeout(() => {
      this.connect(this.userId);
    }, RECONNECT_INTERVAL);
  }

  /**
   * Send message through WebSocket
   */
  sendMessage(message) {
    if (!this.isConnected || !this.ws) {
      console.warn('WebSocket not connected, cannot send message');
      return false;
    }

    try {
      const messageWithTimestamp = {
        ...message,
        timestamp: new Date().toISOString(),
        user_id: this.userId
      };

      this.ws.send(JSON.stringify(messageWithTimestamp));
      return true;
    } catch (error) {
      console.error('Error sending WebSocket message:', error);
      return false;
    }
  }

  /**
   * Send text message to agent
   */
  sendTextToAgent(text, context = '') {
    return this.sendMessage({
      type: 'text_input',
      data: {
        content: text,
        context: context,
        input_type: 'text'
      }
    });
  }

  /**
   * Send voice processing request
   */
  sendVoiceProcessingRequest(audioData, context = '') {
    return this.sendMessage({
      type: 'voice_input',
      data: {
        audio_data: audioData,
        context: context,
        input_type: 'voice'
      }
    });
  }

  /**
   * Send image processing request
   */
  sendImageProcessingRequest(imageData, context = '') {
    return this.sendMessage({
      type: 'image_input',
      data: {
        image_data: imageData,
        context: context,
        input_type: 'image'
      }
    });
  }

  /**
   * Handle agent response messages
   */
  handleAgentResponse(message) {
    const handlers = this.messageHandlers.get('agent_response') || [];
    handlers.forEach(handler => handler(message.data));
  }

  /**
   * Handle crisis alert messages
   */
  handleCrisisAlert(message) {
    const handlers = this.messageHandlers.get('crisis_alert') || [];
    handlers.forEach(handler => handler(message.data));
    
    // Show emergency notification
    this.showEmergencyNotification(message.data);
  }

  /**
   * Handle feature trigger messages
   */
  handleFeatureTrigger(message) {
    const handlers = this.messageHandlers.get('feature_trigger') || [];
    handlers.forEach(handler => handler(message.data));
  }

  /**
   * Handle notification messages
   */
  handleNotification(message) {
    const handlers = this.messageHandlers.get('notification') || [];
    handlers.forEach(handler => handler(message.data));
  }

  /**
   * Handle heartbeat messages
   */
  handleHeartbeat(message) {
    // Respond to server heartbeat
    this.sendMessage({
      type: 'heartbeat_response',
      data: { timestamp: new Date().toISOString() }
    });
  }

  /**
   * Handle generic messages
   */
  handleGenericMessage(message) {
    const handlers = this.messageHandlers.get('generic') || [];
    handlers.forEach(handler => handler(message));
  }

  /**
   * Register message handler
   */
  onMessage(messageType, handler) {
    if (!this.messageHandlers.has(messageType)) {
      this.messageHandlers.set(messageType, []);
    }
    this.messageHandlers.get(messageType).push(handler);

    // Return unsubscribe function
    return () => {
      const handlers = this.messageHandlers.get(messageType);
      if (handlers) {
        const index = handlers.indexOf(handler);
        if (index > -1) {
          handlers.splice(index, 1);
        }
      }
    };
  }

  /**
   * Register connection event handlers
   */
  onConnection(handlers) {
    this.connectionHandlers.push(handlers);

    // Return unsubscribe function
    return () => {
      const index = this.connectionHandlers.indexOf(handlers);
      if (index > -1) {
        this.connectionHandlers.splice(index, 1);
      }
    };
  }

  /**
   * Start heartbeat to keep connection alive
   */
  startHeartbeat() {
    this.heartbeatInterval = setInterval(() => {
      if (this.isConnected) {
        this.sendMessage({
          type: 'heartbeat',
          data: { timestamp: new Date().toISOString() }
        });
      }
    }, 30000); // Send heartbeat every 30 seconds
  }

  /**
   * Stop heartbeat
   */
  stopHeartbeat() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  /**
   * Show emergency notification
   */
  showEmergencyNotification(alertData) {
    // This would integrate with React Native's notification system
    console.log('Emergency Alert:', alertData);
    
    // You would typically use a notification library here
    // For example: PushNotification.localNotification()
  }

  /**
   * Disconnect WebSocket
   */
  disconnect() {
    if (this.ws) {
      this.isConnected = false;
      this.stopHeartbeat();
      this.ws.close(1000, 'Client disconnecting');
      this.ws = null;
    }
  }

  /**
   * Get connection status
   */
  getConnectionStatus() {
    return {
      isConnected: this.isConnected,
      userId: this.userId,
      reconnectAttempts: this.reconnectAttempts,
      readyState: this.ws ? this.ws.readyState : WebSocket.CLOSED
    };
  }

  /**
   * Clear all message handlers
   */
  clearHandlers() {
    this.messageHandlers.clear();
    this.connectionHandlers = [];
  }
}

export default new WebSocketService();
