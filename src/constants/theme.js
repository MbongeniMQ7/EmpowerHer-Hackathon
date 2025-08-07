export const COLORS = {
  // Primary colors with warm, caring tones
  primary: '#6B46C1', // Deep purple - trust and wisdom
  primaryLight: '#8B5CF6',
  primaryDark: '#553C9A',
  
  // Secondary colors - warm and supportive
  secondary: '#F59E0B', // Warm amber - hope and strength
  secondaryLight: '#FCD34D',
  secondaryDark: '#D97706',
  
  // Accent colors
  accent: '#EC4899', // Soft pink - compassion and care
  accentLight: '#F9A8D4',
  accentDark: '#DB2777',
  
  // Status colors
  success: '#10B981',
  successLight: '#6EE7B7',
  warning: '#F59E0B',
  error: '#EF4444',
  errorLight: '#FCA5A5',
  
  // Emergency colors
  emergency: '#DC2626',
  emergencyBg: '#FEF2F2',
  
  // Safe colors - calming greens
  safe: '#059669',
  safeBg: '#ECFDF5',
  
  // Neutral colors
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceLight: '#F8FAFC',
  
  // Text colors
  text: '#1F2937',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  textOnPrimary: '#FFFFFF',
  
  // Border colors
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  
  // Special UI colors
  shadow: 'rgba(0, 0, 0, 0.1)',
  shadowDark: 'rgba(0, 0, 0, 0.2)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  
  // Disguise mode colors (calculator theme)
  disguise: {
    background: '#1C1C1E',
    surface: '#2C2C2E',
    button: '#48484A',
    buttonPressed: '#636366',
    text: '#FFFFFF',
    accent: '#007AFF'
  }
};

export const FONTS = {
  // Font families
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
  
  // Font sizes
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48
};

export const SPACING = {
  xs: 4,
  sm: 8,
  base: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64
};

export const BORDER_RADIUS = {
  sm: 6,
  base: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999
};

export const SHADOWS = {
  sm: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2
  },
  base: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  lg: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5
  },
  xl: {
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8
  }
};
