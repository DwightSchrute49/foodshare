import { useState, useEffect } from 'react';

/**
 * Custom hook for debouncing values
 * Useful for search inputs, API calls, etc.
 * @param {any} value - The value to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {any} - Debounced value
 */
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set debouncedValue to value after the specified delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancel the timeout if value changes (also on component unmount)
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

/**
 * Custom hook for debounced callback
 * @param {function} callback - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @param {array} deps - Dependencies array
 * @returns {function} - Debounced callback function
 */
export const useDebouncedCallback = (callback, delay, deps = []) => {
  const [debouncedCallback, setDebouncedCallback] = useState(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedCallback(() => callback);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [...deps, delay]);

  return debouncedCallback;
};

/**
 * Custom hook for search with debounce
 * @param {function} searchFunction - Function to call for search
 * @param {number} delay - Debounce delay in milliseconds
 * @returns {object} - { searchTerm, setSearchTerm, results, loading, error }
 */
export const useDebouncedSearch = (searchFunction, delay = 300) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedSearchTerm = useDebounce(searchTerm, delay);

  useEffect(() => {
    if (debouncedSearchTerm) {
      setLoading(true);
      setError(null);

      searchFunction(debouncedSearchTerm)
        .then((searchResults) => {
          setResults(searchResults);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
          setResults([]);
        });
    } else {
      setResults([]);
      setLoading(false);
      setError(null);
    }
  }, [debouncedSearchTerm, searchFunction]);

  return {
    searchTerm,
    setSearchTerm,
    results,
    loading,
    error
  };
};

export default useDebounce;
