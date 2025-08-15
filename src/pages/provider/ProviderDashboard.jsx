import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";

const ProviderDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const myListings = [
    {
      id: 1,
      title: "Fresh Sandwiches & Salads",
      quantity: "15 portions",
      expiryTime: "2 hours",
      status: "active",
      requests: 8,
      confirmed: 5,
    },
    {
      id: 2,
      title: "Vegetable Curry & Rice",
      quantity: "20 portions",
      expiryTime: "3 hours",
      status: "active",
      requests: 12,
      confirmed: 10,
    },
    {
      id: 3,
      title: "Fruit Salad",
      quantity: "10 portions",
      expiryTime: "1 hour",
      status: "expired",
      requests: 3,
      confirmed: 2,
    },
  ];

  const recentRequests = [
    {
      id: 1,
      user: "John Doe",
      item: "Fresh Sandwiches & Salads",
      quantity: "2 portions",
      requestTime: "10 mins ago",
      status: "pending",
    },
    {
      id: 2,
      user: "Sarah Wilson",
      item: "Vegetable Curry & Rice",
      quantity: "1 portion",
      requestTime: "25 mins ago",
      status: "confirmed",
    },
    {
      id: 3,
      user: "Mike Johnson",
      item: "Fresh Sandwiches & Salads",
      quantity: "3 portions",
      requestTime: "1 hour ago",
      status: "completed",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-success-100 text-success-800";
      case "expired":
        return "bg-danger-100 text-danger-800";
      case "pending":
        return "bg-warning-100 text-warning-800";
      case "confirmed":
        return "bg-primary-100 text-primary-800";
      case "completed":
        return "bg-secondary-100 text-secondary-800";
      default:
        return "bg-secondary-100 text-secondary-800";
    }
  };

  return (
    <DashboardLayout
      userType="provider"
      title="Campus Canteen A"
      subtitle="Manage your food donations and track impact"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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
                Active Listings
              </p>
              <p className="text-2xl font-semibold text-secondary-900">3</p>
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
                Meals Donated
              </p>
              <p className="text-2xl font-semibold text-secondary-900">234</p>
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
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-secondary-600">
                People Helped
              </p>
              <p className="text-2xl font-semibold text-secondary-900">156</p>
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
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-secondary-600">
                Impact Score
              </p>
              <p className="text-2xl font-semibold text-secondary-900">92%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-secondary-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("overview")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "overview"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("listings")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "listings"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300"
              }`}
            >
              My Listings
            </button>
            <button
              onClick={() => setActiveTab("requests")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "requests"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300"
              }`}
            >
              Requests
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "analytics"
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300"
              }`}
            >
              Analytics
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="card">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                Recent Activity
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                  <span className="text-sm text-secondary-600">
                    5 new requests for Vegetable Curry
                  </span>
                  <span className="text-xs text-secondary-400">2 mins ago</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <span className="text-sm text-secondary-600">
                    Fresh Sandwiches listing updated
                  </span>
                  <span className="text-xs text-secondary-400">
                    15 mins ago
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-warning-500 rounded-full"></div>
                  <span className="text-sm text-secondary-600">
                    Fruit Salad expired
                  </span>
                  <span className="text-xs text-secondary-400">1 hour ago</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link
                  to="/provider/add-food"
                  className="block w-full btn-primary text-center"
                >
                  Add New Food Item
                </Link>
                <button className="w-full btn-secondary">
                  View All Requests
                </button>
                <button className="w-full btn-outline">Download Report</button>
              </div>
            </div>
          </div>

          {/* Impact Summary */}
          <div className="card">
            <h3 className="text-lg font-semibold text-secondary-900 mb-4">
              This Week's Impact
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-success-600 mb-2">
                  45
                </div>
                <div className="text-sm text-secondary-600">Meals Donated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  32
                </div>
                <div className="text-sm text-secondary-600">People Helped</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-warning-600 mb-2">
                  12kg
                </div>
                <div className="text-sm text-secondary-600">
                  Food Waste Prevented
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "listings" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-secondary-900">
              My Food Listings
            </h2>
            <Link to="/provider/add-food" className="btn-primary">
              + Add New Listing
            </Link>
          </div>

          <div className="space-y-4">
            {myListings.map((listing) => (
              <div key={listing.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-secondary-900 mb-1">
                      {listing.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-secondary-500 mb-2">
                      <span>Quantity: {listing.quantity}</span>
                      <span>Expires in: {listing.expiryTime}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-secondary-600">
                        {listing.requests} requests
                      </span>
                      <span className="text-success-600">
                        {listing.confirmed} confirmed
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        listing.status
                      )}`}
                    >
                      {listing.status.charAt(0).toUpperCase() +
                        listing.status.slice(1)}
                    </span>
                    <button className="btn-secondary text-sm">Edit</button>
                    <button className="text-danger-600 hover:text-danger-700 text-sm">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "requests" && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-secondary-900">
            Food Requests
          </h2>

          <div className="space-y-4">
            {recentRequests.map((request) => (
              <div key={request.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-secondary-900 mb-1">
                      {request.user}
                    </h3>
                    <p className="text-sm text-secondary-600 mb-1">
                      Requested: {request.item}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-secondary-500">
                      <span>Quantity: {request.quantity}</span>
                      <span>{request.requestTime}</span>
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
                    {request.status === "pending" && (
                      <>
                        <button className="btn-primary text-sm">Approve</button>
                        <button className="btn-secondary text-sm">
                          Decline
                        </button>
                      </>
                    )}
                    {request.status === "confirmed" && (
                      <button className="btn-secondary text-sm">
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "analytics" && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-secondary-900">
            Analytics & Reports
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                Monthly Impact
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">Meals Donated</span>
                  <span className="font-semibold">234</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">
                    Food Waste Prevented
                  </span>
                  <span className="font-semibold">89 kg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">CO2 Saved</span>
                  <span className="font-semibold">156 kg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">People Helped</span>
                  <span className="font-semibold">156</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                Performance Metrics
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-secondary-600">Response Rate</span>
                    <span className="font-semibold">92%</span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-2">
                    <div
                      className="bg-success-600 h-2 rounded-full"
                      style={{ width: "92%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-secondary-600">
                      Pickup Success Rate
                    </span>
                    <span className="font-semibold">87%</span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: "87%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-secondary-600">User Rating</span>
                    <span className="font-semibold">4.8/5</span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-2">
                    <div
                      className="bg-warning-600 h-2 rounded-full"
                      style={{ width: "96%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ProviderDashboard;
