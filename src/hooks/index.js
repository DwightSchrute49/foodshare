/**
 * Centralized exports for all custom hooks
 */

// Auth hook
export { default as useAuth, AuthProvider } from './useAuth';

// Local storage hooks
export { 
  default as useLocalStorage, 
  useUserPreferences 
} from './useLocalStorage';

// API hooks
export { 
  default as useApi, 
  useFoodApi, 
  useNotificationsApi 
} from './useApi';

// Debounce hooks
export { 
  default as useDebounce, 
  useDebouncedCallback, 
  useDebouncedSearch 
} from './useDebounce';
