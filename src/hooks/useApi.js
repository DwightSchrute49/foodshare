import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for API calls with loading, error, and data states
 * @param {string} url - API endpoint URL
 * @param {object} options - Fetch options
 * @param {boolean} immediate - Whether to fetch immediately on mount
 * @returns {object} - { data, loading, error, refetch }
 */
export const useApi = (url, options = {}, immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Get auth token from localStorage
      const token = localStorage.getItem('authToken');
      
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [fetchData, immediate]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
};

/**
 * Hook for managing food-related API calls
 */
export const useFoodApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAvailableFood = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);

    try {
      // Mock API call - in real app, this would be actual API
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
      
      // Mock data based on filters
      const mockFood = [
        {
          id: 1,
          title: "Fresh Sandwiches & Salads",
          provider: "Campus Canteen A",
          location: "Building 1, Ground Floor",
          distance: "0.2 km",
          image: "🥪",
          type: "Lunch",
          quantity: "15 portions",
          expiryTime: "2 hours",
          price: "Free",
          rating: 4.8,
          description: "Freshly made sandwiches and garden salads"
        },
        // Add more mock data as needed
      ];

      setLoading(false);
      return { success: true, data: mockFood };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const requestFood = useCallback(async (foodId, quantity, message) => {
    setLoading(true);
    setError(null);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockRequest = {
        id: Date.now(),
        foodId,
        quantity,
        message,
        status: 'pending',
        requestedAt: new Date().toISOString()
      };

      setLoading(false);
      return { success: true, data: mockRequest };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const fetchUserRequests = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockRequests = {
        pending: [],
        approved: [],
        completed: [],
        cancelled: []
      };

      setLoading(false);
      return { success: true, data: mockRequests };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const updateRequestStatus = useCallback(async (requestId, status) => {
    setLoading(true);
    setError(null);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setLoading(false);
      return { success: true, message: `Request ${status} successfully` };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  return {
    loading,
    error,
    fetchAvailableFood,
    requestFood,
    fetchUserRequests,
    updateRequestStatus
  };
};

/**
 * Hook for managing notifications API
 */
export const useNotificationsApi = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockNotifications = [
        {
          id: 1,
          type: 'request_approved',
          title: 'Request Approved!',
          message: 'Your request for "Fresh Sandwiches & Salads" has been approved.',
          time: '5 minutes ago',
          isRead: false,
          icon: '✅'
        }
        // Add more mock notifications
      ];

      setNotifications(mockNotifications);
      setUnreadCount(mockNotifications.filter(n => !n.isRead).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback(async (notificationId) => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 200));
      
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === notificationId 
            ? { ...notification, isRead: true }
            : notification
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setNotifications(prev => 
        prev.map(notification => ({ ...notification, isRead: true }))
      );
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  }, []);

  return {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markAsRead,
    markAllAsRead
  };
};

export default useApi;
