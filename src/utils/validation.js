/**
 * Utility functions for form validation
 */

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateEmail = (email) => {
  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - { isValid: boolean, error: string, strength: string }
 */
export const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, error: 'Password is required', strength: 'none' };
  }
  
  if (password.length < 8) {
    return { isValid: false, error: 'Password must be at least 8 characters long', strength: 'weak' };
  }
  
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const criteriaMet = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(Boolean).length;
  
  if (criteriaMet < 2) {
    return { 
      isValid: false, 
      error: 'Password must contain at least 2 of: uppercase, lowercase, numbers, special characters',
      strength: 'weak'
    };
  }
  
  let strength = 'weak';
  if (criteriaMet >= 3 && password.length >= 10) {
    strength = 'strong';
  } else if (criteriaMet >= 2 && password.length >= 8) {
    strength = 'medium';
  }
  
  return { isValid: true, error: '', strength };
};

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validatePhone = (phone) => {
  if (!phone) {
    return { isValid: false, error: 'Phone number is required' };
  }
  
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length < 10) {
    return { isValid: false, error: 'Phone number must be at least 10 digits' };
  }
  
  if (cleaned.length > 15) {
    return { isValid: false, error: 'Phone number is too long' };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate required field
 * @param {any} value - Value to validate
 * @param {string} fieldName - Name of the field for error message
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return { isValid: false, error: `${fieldName} is required` };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate minimum length
 * @param {string} value - Value to validate
 * @param {number} minLength - Minimum length required
 * @param {string} fieldName - Name of the field for error message
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateMinLength = (value, minLength, fieldName = 'This field') => {
  if (!value || value.length < minLength) {
    return { 
      isValid: false, 
      error: `${fieldName} must be at least ${minLength} characters long` 
    };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate maximum length
 * @param {string} value - Value to validate
 * @param {number} maxLength - Maximum length allowed
 * @param {string} fieldName - Name of the field for error message
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateMaxLength = (value, maxLength, fieldName = 'This field') => {
  if (value && value.length > maxLength) {
    return { 
      isValid: false, 
      error: `${fieldName} must be no more than ${maxLength} characters long` 
    };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate URL
 * @param {string} url - URL to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateUrl = (url) => {
  if (!url) {
    return { isValid: false, error: 'URL is required' };
  }
  
  try {
    new URL(url);
    return { isValid: true, error: '' };
  } catch {
    return { isValid: false, error: 'Please enter a valid URL' };
  }
};

/**
 * Validate number range
 * @param {number} value - Number to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {string} fieldName - Name of the field for error message
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateNumberRange = (value, min, max, fieldName = 'This field') => {
  const num = Number(value);
  
  if (isNaN(num)) {
    return { isValid: false, error: `${fieldName} must be a valid number` };
  }
  
  if (num < min || num > max) {
    return { 
      isValid: false, 
      error: `${fieldName} must be between ${min} and ${max}` 
    };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate file type
 * @param {File} file - File to validate
 * @param {string[]} allowedTypes - Array of allowed MIME types
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateFileType = (file, allowedTypes) => {
  if (!file) {
    return { isValid: false, error: 'File is required' };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return { 
      isValid: false, 
      error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}` 
    };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate file size
 * @param {File} file - File to validate
 * @param {number} maxSizeInMB - Maximum file size in MB
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateFileSize = (file, maxSizeInMB) => {
  if (!file) {
    return { isValid: false, error: 'File is required' };
  }
  
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  
  if (file.size > maxSizeInBytes) {
    return { 
      isValid: false, 
      error: `File size must be less than ${maxSizeInMB}MB` 
    };
  }
  
  return { isValid: true, error: '' };
};

/**
 * Validate form with multiple fields
 * @param {object} formData - Form data object
 * @param {object} validationRules - Validation rules object
 * @returns {object} - { isValid: boolean, errors: object }
 */
export const validateForm = (formData, validationRules) => {
  const errors = {};
  let isValid = true;
  
  Object.keys(validationRules).forEach(fieldName => {
    const rules = validationRules[fieldName];
    const value = formData[fieldName];
    
    for (const rule of rules) {
      const result = rule(value);
      if (!result.isValid) {
        errors[fieldName] = result.error;
        isValid = false;
        break; // Stop at first error for this field
      }
    }
  });
  
  return { isValid, errors };
};

/**
 * Common validation rules for food sharing app
 */
export const validationRules = {
  // User registration
  firstName: [
    (value) => validateRequired(value, 'First name'),
    (value) => validateMinLength(value, 2, 'First name'),
    (value) => validateMaxLength(value, 50, 'First name')
  ],
  
  lastName: [
    (value) => validateRequired(value, 'Last name'),
    (value) => validateMinLength(value, 2, 'Last name'),
    (value) => validateMaxLength(value, 50, 'Last name')
  ],
  
  email: [
    (value) => validateRequired(value, 'Email'),
    (value) => validateEmail(value)
  ],
  
  password: [
    (value) => validateRequired(value, 'Password'),
    (value) => validatePassword(value)
  ],
  
  phone: [
    (value) => validateRequired(value, 'Phone number'),
    (value) => validatePhone(value)
  ],
  
  // Food listing
  foodTitle: [
    (value) => validateRequired(value, 'Food title'),
    (value) => validateMinLength(value, 3, 'Food title'),
    (value) => validateMaxLength(value, 100, 'Food title')
  ],
  
  foodDescription: [
    (value) => validateRequired(value, 'Food description'),
    (value) => validateMinLength(value, 10, 'Food description'),
    (value) => validateMaxLength(value, 500, 'Food description')
  ],
  
  quantity: [
    (value) => validateRequired(value, 'Quantity'),
    (value) => validateNumberRange(value, 1, 1000, 'Quantity')
  ]
};

export default {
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
};
