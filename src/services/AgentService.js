import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Backend API configuration
const API_BASE_URL = 'http://localhost:8000'; // Update this for production
const API_TIMEOUT = 30000; // 30 seconds for voice/image processing

class AgentService {
  constructor() {
    this.apiClient = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for authentication
    this.apiClient.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('userToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.apiClient.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Send text message to AI agent
   */
  async sendTextMessage(userId, message) {
    try {
      const response = await this.apiClient.post('/agent/chat', {
        user_id: userId,
        content: message,
        input_type: 'text'
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to send message'
      };
    }
  }

  /**
   * Process voice input with AI agent
   */
  async processVoiceInput(userId, audioUri, context = '') {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('context', context);
      formData.append('audio_file', {
        uri: audioUri,
        type: 'audio/wav',
        name: 'voice_input.wav',
      });

      const response = await this.apiClient.post('/agent/process-voice', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000, // Extended timeout for voice processing
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to process voice input'
      };
    }
  }

  /**
   * Process image input with AI agent
   */
  async processImageInput(userId, imageUri, context = '') {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('context', context);
      formData.append('image_file', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'image_input.jpg',
      });

      const response = await this.apiClient.post('/agent/process-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 45000, // Extended timeout for image processing
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to process image input'
      };
    }
  }

  /**
   * Get user insights and recommendations
   */
  async getUserInsights(userId) {
    try {
      const response = await this.apiClient.get(`/agent/insights/${userId}`);

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get insights'
      };
    }
  }

  /**
   * Get conversation history
   */
  async getConversationHistory(userId, limit = 20) {
    try {
      const response = await this.apiClient.get(`/agent/history/${userId}`, {
        params: { limit }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get conversation history'
      };
    }
  }

  /**
   * Trigger emergency alert
   */
  async triggerEmergencyAlert(userId, alertData) {
    try {
      const response = await this.apiClient.post('/agent/emergency-alert', null, {
        params: { user_id: userId },
        data: alertData
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to trigger emergency alert'
      };
    }
  }

  /**
   * Get agent status and capabilities
   */
  async getAgentStatus() {
    try {
      const response = await this.apiClient.get('/agent/status');

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get agent status'
      };
    }
  }

  /**
   * Submit feedback about agent interaction
   */
  async submitFeedback(userId, feedback) {
    try {
      const response = await this.apiClient.post('/agent/feedback', feedback, {
        params: { user_id: userId }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to submit feedback'
      };
    }
  }

  /**
   * Delete conversation history (privacy)
   */
  async deleteConversationHistory(userId) {
    try {
      const response = await this.apiClient.delete(`/agent/history/${userId}`);

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to delete conversation history'
      };
    }
  }

  /**
   * Trigger specific app features
   */
  async triggerAppFeature(userId, featureName, context = '') {
    try {
      const response = await this.apiClient.post('/app/trigger-feature', {
        user_id: userId,
        feature_name: featureName,
        context: context
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to trigger feature'
      };
    }
  }

  /**
   * Handle emergency actions
   */
  async handleEmergencyAction(userId, emergencyType, severity, context) {
    try {
      const response = await this.apiClient.post('/app/emergency-action', {
        user_id: userId,
        emergency_type: emergencyType,
        severity: severity,
        context: context
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to handle emergency action'
      };
    }
  }

  /**
   * Get available app features
   */
  async getAvailableFeatures() {
    try {
      const response = await this.apiClient.get('/app/features');

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get available features'
      };
    }
  }

  /**
   * Get integration status
   */
  async getIntegrationStatus(userId) {
    try {
      const response = await this.apiClient.get(`/app/integration-status/${userId}`);

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get integration status'
      };
    }
  }
}

export default new AgentService();
