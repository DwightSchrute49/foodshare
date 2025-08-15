import { useState } from 'react';
import DashboardLayout from '../../components/common/DashboardLayout';

const MyRequests = () => {
  const [activeTab, setActiveTab] = useState('pending');

  // Mock data for requests
  const requests = {
    pending: [
      {
        id: 1,
        title: "Fresh Sandwiches & Salads",
        provider: "Campus Canteen A",
        location: "Building 1, Ground Floor",
        image: "🥪",
        requestedAt: "2024-01-15 14:30",
        status: "pending",
        quantity: "2 portions",
        pickupTime: "Today, 6:00 PM",
        message: "Looking forward to picking up. Thank you!"
      },
      {
        id: 2,
        title: "Pizza Slices",
        provider: "Student Union Cafe",
        location: "Student Center",
        image: "🍕",
        requestedAt: "2024-01-15 15:45",
        status: "pending",
        quantity: "3 slices",
        pickupTime: "Today, 7:30 PM",
        message: "Can I get extra napkins please?"
      }
    ],
    approved: [
      {
        id: 3,
        title: "Fresh Fruits & Yogurt",
        provider: "Health Food Corner",
        location: "Library Building",
        image: "🍎",
        requestedAt: "2024-01-14 16:20",
        status: "approved",
        quantity: "1 cup",
        pickupTime: "Tomorrow, 2:00 PM",
        approvedAt: "2024-01-14 16:45",
        message: "Perfect for my study break!"
      },
      {
        id: 4,
        title: "Breakfast Muffins",
        provider: "Morning Cafe",
        location: "Dormitory Block A",
        image: "🧁",
        requestedAt: "2024-01-13 09:15",
        status: "approved",
        quantity: "2 muffins",
        pickupTime: "Today, 8:00 AM",
        approvedAt: "2024-01-13 09:30",
        message: "Great way to start the day!"
      }
    ],
    completed: [
      {
        id: 5,
        title: "Vegetarian Curry",
        provider: "Spice Garden",
        location: "Building 3, Cafeteria",
        image: "🍛",
        requestedAt: "2024-01-12 12:00",
        status: "completed",
        quantity: "1 portion",
        pickupTime: "2024-01-12 1:00 PM",
        completedAt: "2024-01-12 13:15",
        rating: 5,
        message: "Absolutely delicious! Thank you so much."
      },
      {
        id: 6,
        title: "Pasta & Garlic Bread",
        provider: "Italian Corner",
        location: "Food Court",
        image: "🍝",
        requestedAt: "2024-01-11 18:30",
        status: "completed",
        quantity: "1 portion",
        pickupTime: "2024-01-11 7:00 PM",
        completedAt: "2024-01-11 19:10",
        rating: 4,
        message: "Good portion size and tasty!"
      }
    ],
    cancelled: [
      {
        id: 7,
        title: "Sushi Rolls",
        provider: "Asian Kitchen",
        location: "Food Court",
        image: "🍣",
        requestedAt: "2024-01-10 14:00",
        status: "cancelled",
        quantity: "6 pieces",
        cancelledAt: "2024-01-10 14:30",
        reason: "Provider ran out of stock",
        message: "Was really looking forward to this."
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'approved': return '✅';
      case 'completed': return '🎉';
      case 'cancelled': return '❌';
      default: return '📋';
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  return (
    <DashboardLayout
      userType="user"
      title="My Requests"
      subtitle="Track your food requests and pickup history"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <span className="text-2xl">⏳</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{requests.pending.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <span className="text-2xl">✅</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-gray-900">{requests.approved.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <span className="text-2xl">🎉</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{requests.completed.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <span className="text-2xl">❌</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Cancelled</p>
              <p className="text-2xl font-bold text-gray-900">{requests.cancelled.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {Object.keys(requests).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab} ({requests[tab].length})
              </button>
            ))}
          </nav>
        </div>

        {/* Request List */}
        <div className="p-6">
          {requests[activeTab].length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">{getStatusIcon(activeTab)}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No {activeTab} requests
              </h3>
              <p className="text-gray-600">
                {activeTab === 'pending' && "You don't have any pending requests at the moment."}
                {activeTab === 'approved' && "No approved requests waiting for pickup."}
                {activeTab === 'completed' && "You haven't completed any requests yet."}
                {activeTab === 'cancelled' && "No cancelled requests."}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests[activeTab].map((request) => (
                <div key={request.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="text-3xl">{request.image}</div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{request.title}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                            {request.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          📍 {request.provider} • {request.location}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          📦 {request.quantity} • 🕒 {request.pickupTime}
                        </p>
                        {request.message && (
                          <p className="text-sm text-gray-700 italic bg-gray-50 p-2 rounded">
                            "{request.message}"
                          </p>
                        )}
                        {request.status === 'completed' && request.rating && (
                          <div className="flex items-center mt-2">
                            <span className="text-sm text-gray-600 mr-2">Your rating:</span>
                            <div className="flex">{renderStars(request.rating)}</div>
                          </div>
                        )}
                        {request.status === 'cancelled' && request.reason && (
                          <p className="text-sm text-red-600 mt-2">
                            Reason: {request.reason}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Requested</p>
                      <p className="text-sm font-medium text-gray-900">{request.requestedAt}</p>
                      {request.status === 'pending' && (
                        <button className="mt-2 text-sm text-red-600 hover:text-red-800">
                          Cancel Request
                        </button>
                      )}
                      {request.status === 'approved' && (
                        <button className="mt-2 btn-primary text-sm px-3 py-1">
                          Mark as Picked Up
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyRequests;
