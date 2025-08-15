import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ userType = "user" }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const userMenuItems = [
    { path: "/user/dashboard", icon: "🏠", label: "Home", active: true },
    { path: "/user/browse", icon: "🍽️", label: "Browse Food" },
    { path: "/user/requests", icon: "📋", label: "My Requests" },
    { path: "/user/favorites", icon: "❤️", label: "Favorites" },
    { path: "/user/notifications", icon: "🔔", label: "Notifications" },
    { path: "/user/wallet", icon: "💳", label: "Wallet" },
    { path: "/user/profile", icon: "⚙️", label: "Settings" },
  ];

  const providerMenuItems = [
    { path: "/provider/dashboard", icon: "🏠", label: "Home", active: true },
    { path: "/provider/listings", icon: "📝", label: "My Listings" },
    { path: "/provider/requests", icon: "📋", label: "Requests" },
    { path: "/provider/analytics", icon: "📊", label: "Analytics" },
    { path: "/provider/notifications", icon: "🔔", label: "Notifications" },
    { path: "/provider/wallet", icon: "💳", label: "Wallet" },
    { path: "/provider/profile", icon: "⚙️", label: "Settings" },
  ];

  const menuItems = userType === "provider" ? providerMenuItems : userMenuItems;

  return (
    <div
      className={`bg-primary-800 text-white h-screen fixed left-0 top-0 z-40 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-primary-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">🍽️</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-secondary-200 bg-clip-text text-transparent">
                FoodShare
              </span>
            </Link>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded-lg hover:bg-primary-700 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isCollapsed ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-6">
        <ul className="space-y-2 px-3">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                  isActive(item.path)
                    ? "bg-secondary-500 text-white shadow-lg border-l-4 border-secondary-300"
                    : "text-primary-100 hover:bg-primary-700 hover:text-white hover:border-l-4 hover:border-secondary-400"
                }`}
              >
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                {!isCollapsed && (
                  <span className="font-medium">{item.label}</span>
                )}
                {isCollapsed && (
                  <div className="absolute left-16 bg-primary-900 text-white px-2 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-4 left-0 right-0 px-3">
        <div className="border-t border-primary-700 pt-4">
          <Link
            to="/logout"
            className="flex items-center space-x-3 px-3 py-3 rounded-lg text-primary-100 hover:bg-primary-700 hover:text-white transition-all duration-200 group"
          >
            <span className="text-xl flex-shrink-0">🚪</span>
            {!isCollapsed && <span className="font-medium">Logout</span>}
            {isCollapsed && (
              <div className="absolute left-16 bg-primary-900 text-white px-2 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                Logout
              </div>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
