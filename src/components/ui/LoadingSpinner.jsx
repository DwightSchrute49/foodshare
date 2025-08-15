import React from 'react';

/**
 * Loading Spinner Component
 * @param {object} props - Component props
 * @param {string} props.size - Spinner size (sm, md, lg)
 * @param {string} props.color - Spinner color (primary, secondary, white)
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.text - Loading text to display
 * @param {boolean} props.overlay - Whether to show as overlay
 * @returns {React.Component} LoadingSpinner component
 */
const LoadingSpinner = ({
  size = 'md',
  color = 'primary',
  className = '',
  text = '',
  overlay = false
}) => {
  // Size classes
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  // Color classes
  const colorClasses = {
    primary: 'text-primary-600',
    secondary: 'text-secondary-500',
    white: 'text-white',
    gray: 'text-gray-600'
  };

  const spinnerClasses = `animate-spin ${sizeClasses[size]} ${colorClasses[color]} ${className}`;

  const spinner = (
    <div className={`flex flex-col items-center justify-center ${overlay ? 'space-y-3' : 'space-y-2'}`}>
      <svg
        className={spinnerClasses}
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {text && (
        <p className={`text-sm ${colorClasses[color]} font-medium`}>
          {text}
        </p>
      )}
    </div>
  );

  if (overlay) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-75">
        {spinner}
      </div>
    );
  }

  return spinner;
};

/**
 * Skeleton Loading Component
 */
export const Skeleton = ({
  width = 'w-full',
  height = 'h-4',
  className = '',
  rounded = 'rounded'
}) => {
  return (
    <div
      className={`animate-pulse bg-gray-200 ${width} ${height} ${rounded} ${className}`}
    />
  );
};

/**
 * Card Skeleton Component
 */
export const CardSkeleton = ({ showImage = true, lines = 3 }) => {
  return (
    <div className="card animate-pulse">
      {showImage && (
        <Skeleton width="w-full" height="h-48" rounded="rounded-t-lg" className="mb-4" />
      )}
      <div className="space-y-3">
        <Skeleton width="w-3/4" height="h-6" />
        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton
            key={index}
            width={index === lines - 1 ? 'w-1/2' : 'w-full'}
            height="h-4"
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Table Skeleton Component
 */
export const TableSkeleton = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: columns }).map((_, index) => (
          <Skeleton key={index} width="w-full" height="h-6" />
        ))}
      </div>
      
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="grid grid-cols-4 gap-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={colIndex} width="w-full" height="h-4" />
          ))}
        </div>
      ))}
    </div>
  );
};

/**
 * Page Loading Component
 */
export const PageLoading = ({ text = 'Loading...' }) => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <LoadingSpinner size="lg" text={text} />
    </div>
  );
};

/**
 * Button Loading Component
 */
export const ButtonLoading = ({ size = 'sm' }) => {
  return (
    <LoadingSpinner size={size} color="white" />
  );
};

export default LoadingSpinner;
