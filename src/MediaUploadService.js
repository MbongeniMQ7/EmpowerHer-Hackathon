import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Backend API configuration
const API_BASE_URL = 'http://localhost:8000'; // Update this for production
const API_TIMEOUT = 60000; // 60 seconds for large file uploads

class MediaUploadService {
  constructor() {
    this.apiClient = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'multipart/form-data',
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
        console.error('Media Upload Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Upload media file (image, audio, video)
   */
  async uploadMedia(userId, fileUri, fileName, fileType, context = '', category = 'general') {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('context', context);
      formData.append('category', category);
      formData.append('file', {
        uri: fileUri,
        type: fileType,
        name: fileName,
      });

      const response = await this.apiClient.post('/media/upload', formData, {
        timeout: this.API_TIMEOUT,
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          // You can emit events here for progress tracking
          console.log(`Upload progress: ${percentCompleted}%`);
        },
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to upload media'
      };
    }
  }

  /**
   * Upload image with context
   */
  async uploadImage(userId, imageUri, context = '') {
    const fileName = `image_${Date.now()}.jpg`;
    return await this.uploadMedia(userId, imageUri, fileName, 'image/jpeg', context, 'image');
  }

  /**
   * Upload audio recording
   */
  async uploadAudio(userId, audioUri, context = '') {
    const fileName = `audio_${Date.now()}.wav`;
    return await this.uploadMedia(userId, audioUri, fileName, 'audio/wav', context, 'audio');
  }

  /**
   * Upload video
   */
  async uploadVideo(userId, videoUri, context = '') {
    const fileName = `video_${Date.now()}.mp4`;
    return await this.uploadMedia(userId, videoUri, fileName, 'video/mp4', context, 'video');
  }

  /**
   * Get user's uploaded media files
   */
  async getUserMedia(userId, limit = 20) {
    try {
      const response = await this.apiClient.get(`/media/user/${userId}`, {
        params: { limit }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get user media'
      };
    }
  }

  /**
   * Delete media file
   */
  async deleteMedia(mediaId, userId) {
    try {
      const response = await this.apiClient.delete(`/media/delete/${mediaId}`, {
        params: { user_id: userId }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to delete media'
      };
    }
  }

  /**
   * Get download URL for media file
   */
  async getMediaDownloadUrl(mediaId, userId) {
    try {
      const response = await this.apiClient.get(`/media/download/${mediaId}`, {
        params: { user_id: userId }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get download URL'
      };
    }
  }

  /**
   * Analyze uploaded media with AI
   */
  async analyzeMedia(mediaId, userId, analysisType = 'general') {
    try {
      const response = await this.apiClient.post(`/media/analyze/${mediaId}`, null, {
        params: { 
          user_id: userId,
          analysis_type: analysisType
        },
        timeout: 90000, // Extended timeout for AI analysis
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to analyze media'
      };
    }
  }

  /**
   * Get media upload statistics
   */
  async getMediaStats(userId) {
    try {
      const response = await this.apiClient.get(`/media/stats/${userId}`);

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to get media stats'
      };
    }
  }

  /**
   * Cleanup old media files
   */
  async cleanupOldMedia(userId, daysOld = 30) {
    try {
      const response = await this.apiClient.post(`/media/cleanup/${userId}`, null, {
        params: { days_old: daysOld }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to cleanup old media'
      };
    }
  }

  /**
   * Validate file before upload
   */
  validateFile(fileUri, fileType, fileSize) {
    const maxSize = 50 * 1024 * 1024; // 50MB
    const allowedTypes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp',
      'audio/wav', 'audio/mp3', 'audio/m4a', 'audio/aac',
      'video/mp4', 'video/avi', 'video/mov', 'video/wmv'
    ];

    if (!fileUri) {
      return { valid: false, error: 'File URI is required' };
    }

    if (!allowedTypes.includes(fileType.toLowerCase())) {
      return { valid: false, error: 'File type not supported' };
    }

    if (fileSize > maxSize) {
      return { valid: false, error: 'File size exceeds 50MB limit' };
    }

    return { valid: true };
  }

  /**
   * Get file type from URI
   */
  getFileTypeFromUri(uri) {
    const extension = uri.split('.').pop().toLowerCase();
    const typeMap = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      bmp: 'image/bmp',
      webp: 'image/webp',
      wav: 'audio/wav',
      mp3: 'audio/mp3',
      m4a: 'audio/m4a',
      aac: 'audio/aac',
      mp4: 'video/mp4',
      avi: 'video/avi',
      mov: 'video/mov',
      wmv: 'video/wmv'
    };

    return typeMap[extension] || 'application/octet-stream';
  }

  /**
   * Create thumbnail for video
   */
  async createVideoThumbnail(videoUri) {
    try {
      // This would require additional libraries like react-native-video-processing
      // For now, return a placeholder implementation
      return {
        success: true,
        thumbnailUri: videoUri, // Placeholder
        message: 'Thumbnail creation would be implemented with video processing library'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to create video thumbnail'
      };
    }
  }
}

export default new MediaUploadService();
