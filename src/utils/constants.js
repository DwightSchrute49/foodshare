/**
 * Application constants and configuration
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3
};

// User Types
export const USER_TYPES = {
  USER: 'user',
  PROVIDER: 'provider',
  ADMIN: 'admin'
};

// Food Categories
export const FOOD_CATEGORIES = [
  { value: 'breakfast', label: 'Breakfast', icon: '🥞' },
  { value: 'lunch', label: 'Lunch', icon: '🍽️' },
  { value: 'dinner', label: 'Dinner', icon: '🍝' },
  { value: 'snacks', label: 'Snacks', icon: '🍿' },
  { value: 'beverages', label: 'Beverages', icon: '🥤' },
  { value: 'desserts', label: 'Desserts', icon: '🍰' },
  { value: 'fruits', label: 'Fruits', icon: '🍎' },
  { value: 'vegetables', label: 'Vegetables', icon: '🥗' }
];

// Dietary Restrictions
export const DIETARY_RESTRICTIONS = [
  { value: 'vegetarian', label: 'Vegetarian', icon: '🥬' },
  { value: 'vegan', label: 'Vegan', icon: '🌱' },
  { value: 'gluten-free', label: 'Gluten Free', icon: '🌾' },
  { value: 'dairy-free', label: 'Dairy Free', icon: '🥛' },
  { value: 'nut-free', label: 'Nut Free', icon: '🥜' },
  { value: 'halal', label: 'Halal', icon: '☪️' },
  { value: 'kosher', label: 'Kosher', icon: '✡️' },
  { value: 'keto', label: 'Keto', icon: '🥑' },
  { value: 'paleo', label: 'Paleo', icon: '🍖' }
];

// Common Allergies
export const COMMON_ALLERGIES = [
  { value: 'nuts', label: 'Nuts', icon: '🥜' },
  { value: 'dairy', label: 'Dairy', icon: '🥛' },
  { value: 'eggs', label: 'Eggs', icon: '🥚' },
  { value: 'soy', label: 'Soy', icon: '🫘' },
  { value: 'wheat', label: 'Wheat', icon: '🌾' },
  { value: 'fish', label: 'Fish', icon: '🐟' },
  { value: 'shellfish', label: 'Shellfish', icon: '🦐' },
  { value: 'sesame', label: 'Sesame', icon: '🫘' }
];

// Request Status
export const REQUEST_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// Request Status Labels and Colors
export const REQUEST_STATUS_CONFIG = {
  [REQUEST_STATUS.PENDING]: {
    label: 'Pending',
    color: 'bg-yellow-100 text-yellow-800',
    icon: '⏳'
  },
  [REQUEST_STATUS.APPROVED]: {
    label: 'Approved',
    color: 'bg-green-100 text-green-800',
    icon: '✅'
  },
  [REQUEST_STATUS.REJECTED]: {
    label: 'Rejected',
    color: 'bg-red-100 text-red-800',
    icon: '❌'
  },
  [REQUEST_STATUS.COMPLETED]: {
    label: 'Completed',
    color: 'bg-blue-100 text-blue-800',
    icon: '🎉'
  },
  [REQUEST_STATUS.CANCELLED]: {
    label: 'Cancelled',
    color: 'bg-gray-100 text-gray-800',
    icon: '🚫'
  }
};

// Notification Types
export const NOTIFICATION_TYPES = {
  REQUEST_APPROVED: 'request_approved',
  REQUEST_REJECTED: 'request_rejected',
  NEW_FOOD: 'new_food',
  PICKUP_REMINDER: 'pickup_reminder',
  REQUEST_CANCELLED: 'request_cancelled',
  FAVORITE_AVAILABLE: 'favorite_available',
  SYSTEM: 'system',
  PROVIDER_UPDATE: 'provider_update',
  BONUS_POINTS: 'bonus_points'
};

// Campus Locations
export const CAMPUS_LOCATIONS = [
  { value: 'building-1', label: 'Building 1', coordinates: [0, 0] },
  { value: 'building-2', label: 'Building 2', coordinates: [0.1, 0.1] },
  { value: 'building-3', label: 'Building 3', coordinates: [0.2, 0.2] },
  { value: 'student-center', label: 'Student Center', coordinates: [0.15, 0.05] },
  { value: 'library', label: 'Library', coordinates: [0.05, 0.15] },
  { value: 'food-court', label: 'Food Court', coordinates: [0.1, 0.2] },
  { value: 'dormitory-a', label: 'Dormitory Block A', coordinates: [0.3, 0.1] },
  { value: 'dormitory-b', label: 'Dormitory Block B', coordinates: [0.3, 0.2] },
  { value: 'sports-center', label: 'Sports Center', coordinates: [0.25, 0.25] },
  { value: 'admin-building', label: 'Administration Building', coordinates: [0.05, 0.05] }
];

// Time Slots for Pickup
export const PICKUP_TIME_SLOTS = [
  { value: '08:00', label: '8:00 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '17:00', label: '5:00 PM' },
  { value: '18:00', label: '6:00 PM' },
  { value: '19:00', label: '7:00 PM' },
  { value: '20:00', label: '8:00 PM' }
];

// App Theme Colors
export const THEME_COLORS = {
  primary: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a'
  },
  secondary: {
    50: '#fefdf8',
    100: '#fef9e7',
    200: '#fef2cc',
    300: '#fde68a',
    400: '#f0bf4c',
    500: '#f0bf4c',
    600: '#d4a843',
    700: '#b8913a',
    800: '#9c7a31',
    900: '#806328'
  }
};

// File Upload Constraints
export const FILE_UPLOAD = {
  MAX_SIZE_MB: 5,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50],
  MAX_PAGE_SIZE: 100
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  USER_PREFERENCES: 'userPreferences',
  THEME: 'theme',
  LANGUAGE: 'language',
  RECENT_SEARCHES: 'recentSearches',
  FAVORITES: 'favorites'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully!',
  REQUEST_SUBMITTED: 'Food request submitted successfully!',
  REQUEST_CANCELLED: 'Request cancelled successfully.',
  FOOD_ADDED: 'Food listing added successfully!',
  SETTINGS_SAVED: 'Settings saved successfully!',
  PASSWORD_CHANGED: 'Password changed successfully!',
  EMAIL_VERIFIED: 'Email verified successfully!'
};

// Regular Expressions
export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s\-\(\)]+$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
  URL: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/
};

// Feature Flags
export const FEATURE_FLAGS = {
  ENABLE_NOTIFICATIONS: true,
  ENABLE_CHAT: false,
  ENABLE_RATINGS: true,
  ENABLE_ANALYTICS: true,
  ENABLE_GEOLOCATION: true,
  ENABLE_DARK_MODE: false
};

export default {
  API_CONFIG,
  USER_TYPES,
  FOOD_CATEGORIES,
  DIETARY_RESTRICTIONS,
  COMMON_ALLERGIES,
  REQUEST_STATUS,
  REQUEST_STATUS_CONFIG,
  NOTIFICATION_TYPES,
  CAMPUS_LOCATIONS,
  PICKUP_TIME_SLOTS,
  THEME_COLORS,
  FILE_UPLOAD,
  PAGINATION,
  STORAGE_KEYS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  REGEX_PATTERNS,
  FEATURE_FLAGS
};
