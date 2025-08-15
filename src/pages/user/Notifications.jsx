import { useState } from 'react';
import DashboardLayout from '../../components/common/DashboardLayout';

const Notifications = () => {
  const [filter, setFilter] = useState('all');

  // Mock data for notifications
  const notifications = [
    {
      id: 1,
      type: 'request_approved',
      title: 'Request Approved!',
      message: 'Your request for "Fresh Sandwiches & Salads" has been approved by Campus Canteen A.',
      time: '5 minutes ago',
      isRead: false,
      icon: '✅',
      color: 'bg-green-100 text-green-800',
      actionText: 'View Details',
      actionLink: '/user/requests'
    },
    {
      id: 2,
      type: 'new_food',
      title: 'New Food Available!',
      message: 'Health Food Corner just posted "Fresh Fruit Bowls" near Library Building.',
      time: '15 minutes ago',
      isRead: false,
      icon: '🍎',
      color: 'bg-blue-100 text-blue-800',
      actionText: 'View Food',
      actionLink: '/user/browse'
    },
    {
      id: 3,
      type: 'pickup_reminder',
      title: 'Pickup Reminder',
      message: 'Don\'t forget to pick up your approved request from Italian Corner by 7:00 PM today.',
      time: '1 hour ago',
      isRead: true,
      icon: '⏰',
      color: 'bg-yellow-100 text-yellow-800',
      actionText: 'Set Reminder',
      actionLink: '/user/requests'
    },
    {
      id: 4,
      type: 'request_cancelled',
      title: 'Request Cancelled',
      message: 'Your request for "Sushi Rolls" was cancelled because the provider ran out of stock.',
      time: '2 hours ago',
      isRead: true,
      icon: '❌',
      color: 'bg-red-100 text-red-800',
      actionText: 'Browse Similar',
      actionLink: '/user/browse'
    },
    {
      id: 5,
      type: 'favorite_available',
      title: 'Favorite Food Available!',
      message: 'Your favorite "Vegetarian Curry" is now available at Spice Garden.',
      time: '3 hours ago',
      isRead: true,
      icon: '❤️',
      color: 'bg-pink-100 text-pink-800',
      actionText: 'Request Now',
      actionLink: '/user/browse'
    },
    {
      id: 6,
      type: 'system',
      title: 'Welcome to FoodShare!',
      message: 'Thank you for joining our community. Start browsing available food near you.',
      time: '1 day ago',
      isRead: true,
      icon: '🎉',
      color: 'bg-purple-100 text-purple-800',
      actionText: 'Get Started',
      actionLink: '/user/browse'
    },
    {
      id: 7,
      type: 'provider_update',
      title: 'Provider Update',
      message: 'Campus Canteen A has updated their menu with new healthy options.',
      time: '2 days ago',
      isRead: true,
      icon: '📢',
      color: 'bg-indigo-100 text-indigo-800',
      actionText: 'View Menu',
      actionLink: '/user/browse'
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Notifications', count: notifications.length },
    { value: 'unread', label: 'Unread', count: notifications.filter(n => !n.isRead).length },
    { value: 'request_approved', label: 'Approvals', count: notifications.filter(n => n.type === 'request_approved').length },
    { value: 'new_food', label: 'New Food', count: notifications.filter(n => n.type === 'new_food').length },
    { value: 'pickup_reminder', label: 'Reminders', count: notifications.filter(n => n.type === 'pickup_reminder').length }
  ];

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    return notification.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id) => {
    // In a real app, this would update the backend
    console.log(`Marking notification ${id} as read`);
  };

  const markAllAsRead = () => {
    // In a real app, this would update the backend
    console.log('Marking all notifications as read');
  };

  return (
    <DashboardLayout
      userType="user"
      title="Notifications"
      subtitle="Stay updated with your food requests and new opportunities"
    >
      {/* Stats and Actions */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-xl">🔔</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Total Notifications</p>
                <p className="text-xl font-bold text-gray-900">{notifications.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <span className="text-xl">📬</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Unread</p>
                <p className="text-xl font-bold text-gray-900">{unreadCount}</p>
              </div>
            </div>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="btn-secondary text-sm px-4 py-2"
          >
            Mark All as Read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6 overflow-x-auto">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  filter === option.value
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {option.label} ({option.count})
              </button>
            ))}
          </nav>
        </div>

        {/* Notifications List */}
        <div className="divide-y divide-gray-200">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔔</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-600">
                {filter === 'all' 
                  ? "You don't have any notifications yet."
                  : `No ${filter === 'unread' ? 'unread' : filter.replace('_', ' ')} notifications.`
                }
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-6 hover:bg-gray-50 transition-colors ${
                  !notification.isRead ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg ${notification.color}`}>
                    <span className="text-lg">{notification.icon}</span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-sm font-semibold text-gray-900">
                            {notification.title}
                          </h3>
                          {!notification.isRead && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 mt-1">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-xs text-gray-500">{notification.time}</p>
                          <div className="flex items-center space-x-2">
                            {notification.actionText && (
                              <button className="text-xs text-primary-600 hover:text-primary-800 font-medium">
                                {notification.actionText}
                              </button>
                            )}
                            {!notification.isRead && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="text-xs text-gray-500 hover:text-gray-700"
                              >
                                Mark as read
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Request Updates</p>
              <p className="text-xs text-gray-600">Get notified when your requests are approved or cancelled</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">New Food Alerts</p>
              <p className="text-xs text-gray-600">Get notified when new food becomes available</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Pickup Reminders</p>
              <p className="text-xs text-gray-600">Get reminded about upcoming pickups</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
