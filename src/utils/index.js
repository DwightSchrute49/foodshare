/**
 * Centralized exports for all utility functions
 */

// Formatters
export {
  formatDate,
  formatRelativeTime,
  formatCurrency,
  formatNumber,
  formatDistance,
  formatFileSize,
  formatPhoneNumber,
  truncateText,
  capitalizeWords,
  formatTimeRemaining,
  getInitials
} from './formatters';

// Validation
export {
  validateEmail,
  validatePassword,
  validatePhone,
  validateRequired,
  validateMinLength,
  validateMaxLength,
  validateUrl,
  validateNumberRange,
  validateFileType,
  validateFileSize,
  validateForm,
  validationRules
} from './validation';

// Constants
export {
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
} from './constants';
