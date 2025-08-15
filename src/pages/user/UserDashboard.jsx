import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("available");

  // Mock data
  const availableFood = [
    {
      id: 1,
      title: "Fresh Sandwiches & Salads",
      provider: "Campus Canteen A",
      location: "Building 1, Ground Floor",
      distance: "0.2 km",
      quantity: "15 portions",
      expiryTime: "2 hours",
      type: "Lunch",
      image: "🥪",
      tags: ["Vegetarian", "Fresh"],
    },
    {
      id: 2,
      title: "Pizza Slices",
      provider: "Student Center Cafe",
      location: "Student Center, 2nd Floor",
      distance: "0.5 km",
      quantity: "8 slices",
      expiryTime: "1 hour",
      type: "Dinner",
      image: "🍕",
      tags: ["Hot", "Ready to eat"],
    },
    {
      id: 3,
      title: "Fruit & Pastries",
      provider: "Library Cafe",
      location: "Main Library, Entrance",
      distance: "0.8 km",
      quantity: "20 items",
      expiryTime: "4 hours",
      type: "Snacks",
      image: "🥐",
      tags: ["Sweet", "Fresh"],
    },
  ];

  const myRequests = [
    {
      id: 1,
      title: "Fresh Sandwiches & Salads",
      provider: "Campus Canteen A",
      status: "confirmed",
      pickupTime: "2:30 PM",
      quantity: "2 portions",
    },
    {
      id: 2,
      title: "Vegetable Curry",
      provider: "Hostel Mess",
      status: "pending",
      pickupTime: "7:00 PM",
      quantity: "1 portion",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-success-100 text-success-800";
      case "pending":
        return "bg-warning-100 text-warning-800";
      case "completed":
        return "bg-secondary-100 text-secondary-800";
      default:
        return "bg-secondary-100 text-secondary-800";
    }
  };

  return (
    <DashboardLayout
      userType="user"
      title="Welcome back, John!"
      subtitle="Find and request available food near you"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-primary-100 rounded-lg">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-secondary-600">
                Available Now
              </p>
              <p className="text-2xl font-semibold text-secondary-900">12</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-success-100 rounded-lg">
              <svg
                className="w-6 h-6 text-success-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-secondary-600">
                Meals Received
              </p>
              <p className="text-2xl font-semibold text-secondary-900">47</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-warning-100 rounded-lg">
              <svg
                className="w-6 h-6 text-warning-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-secondary-600">
                Nearby Providers
              </p>
              <p className="text-2xl font-semibold text-secondary-900">8</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-secondary-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("available")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "available"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300"
              }`}
            >
              Available Food
            </button>
            <button
              onClick={() => setActiveTab("requests")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "requests"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300"
              }`}
            >
              My Requests
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      {activeTab === "available" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-secondary-900">
              Available Food Near You
            </h2>
            <div className="flex space-x-2">
              <select className="input-field text-sm">
                <option>All Types</option>
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snacks</option>
              </select>
              <select className="input-field text-sm">
                <option>Distance</option>
                <option>Expiry Time</option>
                <option>Quantity</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableFood.map((food) => (
              <div
                key={food.id}
                className="card hover:shadow-lg transition-shadow duration-200"
                style={{ backgroundColor: "rgb(240, 191, 76, 0.3)" }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{food.image}</div>
                  <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                    {food.type}
                  </span>
                </div>

                <h3 className="font-semibold text-secondary-900 mb-2">
                  {food.title}
                </h3>
                <p className="text-sm text-secondary-600 mb-1">
                  {food.provider}
                </p>
                <p className="text-sm text-secondary-500 mb-3">
                  {food.location} • {food.distance}
                </p>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-secondary-600">
                    {food.quantity}
                  </span>
                  <span className="text-sm text-danger-600 font-medium">
                    Expires in {food.expiryTime}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {food.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="w-full btn-primary">Request Food</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "requests" && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-secondary-900">
            My Food Requests
          </h2>

          <div className="space-y-4">
            {myRequests.map((request) => (
              <div key={request.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-secondary-900 mb-1">
                      {request.title}
                    </h3>
                    <p className="text-sm text-secondary-600 mb-2">
                      {request.provider}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-secondary-500">
                      <span>Pickup: {request.pickupTime}</span>
                      <span>Quantity: {request.quantity}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        request.status
                      )}`}
                    >
                      {request.status.charAt(0).toUpperCase() +
                        request.status.slice(1)}
                    </span>
                    <button className="btn-secondary text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default UserDashboard;
